import type { Road } from '../../conditions/road/road.ts'
import type { Pedals } from '../../driving-physics/car/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import { ahead, beside, drive as driveItself, moveLane, SAME_LANE, see, SIDE, type Seen } from './self-driving.ts'

/** What a player does in the race: the car drives itself, and the player overtakes.
 * lane: where it drives, in meters to the right of the middle, or null until it drives by itself.
 * charge: collected right behind another car, from 0 to 1. boosting: the charge is being used.
 * streak: how many cars it passed quickly one after another, streakLeft: seconds to pass the next one. passed: seconds since the last pass, or null. */
export type Duel = { lane: number | null, charge: number, boosting: boolean, streak: number, streakLeft: number, passed: number | null, inFront: number[] }
export const create = (): Duel => ({ lane: null, charge: 0, boosting: false, streak: 0, streakLeft: 0, passed: null, inFront: [] })

/** The charge grows up to this many meters behind a car, is full after this many seconds right behind it, and slowly goes away. */
const TOW = 36, FULL_SECONDS = 3, LOSES = 1 / 20
/** With this much charge a boost is enough to pass somebody. A full one lasts this many seconds. */
export const READY = 0.3
const BOOST_SECONDS = 3, BOOST_POWER = 1.95
/** After passing a car you have this many seconds to pass the next one, and get this much charge for it. */
const STREAK_SECONDS = 9, REWARD = 0.2
/** How good the car drives by itself, like a driver in the middle of the field, and how much later it brakes with the boost. So you only win places by overtaking. */
const BRAVE = 0.935, DIVES = 1.2
/** With nobody this many meters ahead the air is clean, and the car is a bit faster in corners. */
const CLEAN_AIR = 70, FASTER = 0.01
/** The stick must go this far to a side. With a full push the car moves this fast, in meters per second. */
const PULL = 0.2, SIDEWAYS = 8
/** A computer only tries on a road that bends less than this. */
const STRAIGHT = 0.008

/** The car right ahead that can be passed next. */
export function target(me: Seen, all: readonly Seen[], track: map.Track) {
  let best: Seen | null = null, least = TOW
  for (const other of all) {
    const meters = ahead(me.along, other.along, track)
    if (other.car === me.car || other.car.wrecked > 0 || meters < 2 || meters > least) continue
    least = meters; best = other
  }
  return best && { car: best, meters: least }
}

/** Only the button starts the boost, anywhere. Pressing again keeps the rest. */
export function use(duel: Duel, pressed: boolean, dt: number) {
  if (pressed) duel.boosting = !duel.boosting && duel.charge > 0
  if (!duel.boosting) return
  duel.charge = Math.max(0, duel.charge - dt / BOOST_SECONDS)
  if (!duel.charge) duel.boosting = false
}

/** One step: the car takes the corners, the gas makes it go, and the stick moves it to the left or right, where it stays. Returns what the car does. wish: what the player wants. toPits: the pit lane is open here, and the player needs it. */
export function drive(duel: Duel, me: Seen, index: number, wish: Pedals, all: readonly Seen[], track: map.Track, road: Road, toPits: boolean, dt: number): Pedals {
  duel.lane ??= math.clamp(me.offset, -SIDE, SIDE)
  const side = Math.abs(wish.steer) > PULL ? Math.sign(wish.steer) : 0, next = target(me, all, track)
  const inTow = !!next && Math.abs(next.car.offset - me.offset) < SAME_LANE
  if (inTow && !duel.boosting) duel.charge = Math.min(1, duel.charge + dt / FULL_SECONDS * math.smoothstep(TOW, 13, next.meters))
  else if (!duel.boosting) duel.charge = Math.max(0, duel.charge - LOSES * dt)

  const goal = toPits ? track.halfWidth + 2 : side ? math.clamp(duel.lane + wish.steer * SIDEWAYS * dt, -SIDE, SIDE) : duel.lane
  duel.lane = toPits ? math.approach(duel.lane, goal, 9 * dt) : moveLane(duel.lane, goal, me, all, track, dt)
  const own = driveItself(me, index, duel.lane, all, track, road, BRAVE + (all.some(other => { const meters = ahead(me.along, other.along, track); return other.car !== me.car && meters > 0 && meters < CLEAN_AIR }) ? 0 : FASTER), duel.boosting ? DIVES : 1)
  return { gas: wish.gas < 0.1 || wish.brake > 0.1 ? 0 : own.gas, brake: Math.max(own.brake, wish.brake), steer: own.steer }
}

/** When a computer goes past somebody: with enough charge, on a straight. */
function goes(duel: Duel, me: Seen, index: number, all: readonly Seen[], track: map.Track) {
  const next = target(me, all, track), straight = [20, 60, 100].every(meters => Math.abs(track.bend[(index + Math.round(meters / track.step)) % track.count]) < STRAIGHT)
  return next && (duel.boosting || (duel.charge > 0.75 && straight)) ? next.car : null
}
/** Does a computer press the button for the boost now? */
export const wantsBoost = (duel: Duel, me: Seen, index: number, all: readonly Seen[], track: map.Track) => !duel.boosting && !!goes(duel, me, index, all, track)

/** What a computer wants when it drives for a player: it fills the charge behind somebody, and then takes the free side. needsStop: it must go to the crew now. */
export function think(duel: Duel, me: Seen, index: number, all: readonly Seen[], track: map.Track, needsStop: boolean): Pedals {
  const passes = goes(duel, me, index, all, track), next = target(me, all, track), lane = duel.lane ?? me.offset
  const wanted = passes ? (passes.offset > 0.6 ? -SIDE : passes.offset < -0.6 ? SIDE : lane > 0 ? SIDE : -SIDE) : next?.car.offset ?? 0
  return { gas: 1, brake: 0, steer: needsStop ? 1 : Math.abs(wanted - lane) < 0.3 ? 0 : math.clamp(wanted - lane, -1, 1) }
}

/** Who did this player pass in this step? all: how far everybody has driven, in the same order every time. Returns how many cars. */
export function count(duel: Duel, me: number, all: readonly { along: number, plays: boolean }[], dt: number) {
  const before = duel.inFront, mine = all[me].along
  duel.inFront = all.flatMap(({ along, plays }, i) => i !== me && plays && along > mine ? [i] : [])
  duel.streakLeft = Math.max(0, duel.streakLeft - dt)
  if (!duel.streakLeft) duel.streak = 0
  if (duel.passed !== null) duel.passed += dt
  const passed = before.filter(i => all[i]?.plays && !duel.inFront.includes(i)).length
  if (passed) {
    duel.streak += passed; duel.streakLeft = STREAK_SECONDS; duel.passed = 0
    duel.charge = Math.min(1, duel.charge + REWARD * passed)
  }
  return passed
}

/** Somebody this many meters behind, who pulled out, attacks. */
const ATTACK = 24
/** For the screen: is there somebody to pass, which side is free, and on which side does somebody attack? -1 is left, 1 is right, 0 is nobody. behind: right behind the next car, so the charge fills. toNext: the way to get there. */
export function look(everyone: Parameters<typeof see>[0], player: number, track: map.Track) {
  const seen = see(everyone, track), all = seen.filter((_, i) => everyone[i].racer.finished === null), me = seen[player], next = target(me, all, track)
  const free = (side: number) => !beside(me, side, all, track) && !(next && Math.abs(next.car.offset - side * SIDE) < SAME_LANE)
  const attacker = all.find(other => {
    const meters = -ahead(me.along, other.along, track)
    return other.car !== me.car && !other.car.wrecked && meters > 3 && meters < ATTACK && Math.abs(other.offset - me.offset) > SAME_LANE * 0.7 && other.car.speed > me.car.speed
  })
  const off = next ? next.car.offset - me.offset : 0
  return { next, behind: !!next && Math.abs(off) < SAME_LANE, toNext: Math.sign(off), left: free(-1), right: free(1), attack: attacker ? Math.sign(attacker.offset - me.offset) : 0 }
}

export const power = ({ boosting }: Duel) => boosting ? BOOST_POWER : 1
/** The crew, a crash or a rescue moved the car. It goes on from wherever it is then. */
export const letGo = (duel: Duel) => { duel.lane = null; duel.boosting = false }
