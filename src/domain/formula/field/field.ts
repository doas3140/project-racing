import type { Road } from '../../conditions/road/road.ts'
import * as cars from '../../driving-physics/car/api.ts'
import * as damage from '../../driving-physics/car/damage/api.ts'
import * as tires from '../../driving-physics/car/tires/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import * as pitStop from '../../race/pit-stop/api.ts'
import * as race from '../../race/api.ts'
import { ahead, beside, driveItself, moveLane, SAME_LANE, SIDE, type Seen } from '../overtaking/api.ts'

/** Another driver in the race. skill: from 0 to 1. lane: where it drives.
 * guard: the side it blocks, -1 is left, guarding: seconds that it still does. sees: how long it sees an attack already, tired: seconds until it can block again.
 * stuck: how long it is behind a slower car, tries: the side where it overtakes. */
export type Competitor = { car: cars.Car, racer: race.Racer, pit: pitStop.PitStop, skill: number, lane: number, guard: number, guarding: number, sees: number, tired: number, stuck: number, tries: number, trying: number }

export const COUNT = 10
/** How close to the limit the slowest and the best one drive, and how strong their engines are. */
const BRAVE = [0.895, 0.97], POWER = [0.86, 1.02]
/** Far in front of the players they take it easy, and far behind they hurry, so there is always somebody to fight with. */
const HELPS = 0.045, FAR = 260
/** They look in the mirror for this many meters. The worst driver needs this long to react, and the best one this long, in seconds. */
const MIRROR = 30, REACTS = [0.85, 0.3]
/** They may block only once, for this long, and then not again for a while. So trick them: show one side, and take the other. */
const BLOCKS = 1.7, BLOCKS_AGAIN = 5
const PATIENCE = [5, 2], TRIES = 3.5
/** Somebody on the inside has the right to the corner. */
const GIVES_WAY = 0.92, CORNER = 0.006
const STRAIGHT_ON = 60
const BAD_TIRES = 0.12, STUCK_SECONDS = 2.5

/** slots: where each of them starts. */
export function create(track: map.Track, slots: number[], random = Math.random): Competitor[] {
  return Array.from({ length: COUNT }, (_, i) => {
    const { place, racer } = race.lineUp(track, slots[i])
    return { car: cars.create(place.x, place.z, place.heading, 'formula'), racer, pit: pitStop.create(), skill: math.clamp(1 - (i + random() * 0.8) / COUNT), lane: map.locate(track, place.x, place.z, racer.index).offset, guard: 0, guarding: 0, sees: 0, tired: 0, stuck: 0, tries: 0, trying: 0 }
  })
}

const bestTire = (road: Road) => tires.TIRES.reduce((a, b) => tires.grip(b, road.wetness, road.temperature, road.snow) > tires.grip(a, road.wetness, road.temperature, road.snow) ? b : a)
const needsTires = ({ car }: Competitor, road: Road) => tires.missing(car.tire, road.wetness, road.temperature, road.snow) > BAD_TIRES
/** The best tires for the start. */
export const fitTires = (field: Competitor[], road: Road) => { for (const { car } of field) car.tire = bestTire(road) }

/** What one of them does. players: how far the players have driven. */
export function pedals(driver: Competitor, me: Seen, all: readonly Seen[], players: readonly number[], track: map.Track, road: Road, dt: number): cars.Pedals {
  const { skill, racer } = driver
  defend(driver, me, all, track, dt)
  attack(driver, me, all, track, dt)
  // Everybody starts straight ahead, and looks for a place in the first seconds
  const goal = racer.along < STRAIGHT_ON ? driver.lane : driver.guarding > 0 ? driver.guard * SIDE * 0.85 : driver.trying > 0 ? driver.tries * SIDE : 0
  const intoPits = !!track.pitLane && needsTires(driver, road) && map.fromLine(track, racer.along) > track.pitLane.entry[0] - 45 && map.fromLine(track, racer.along) < track.pitLane.entry[1]
  driver.lane = intoPits ? math.approach(driver.lane, track.halfWidth + 2.5, 9 * dt) : moveLane(driver.lane, goal, me, all, track, dt)
  const nearest = players.reduce((best, along) => Math.abs(along - racer.along) < Math.abs(best) ? along - racer.along : best, Infinity)
  const bend = track.bend[(racer.index + 8) % track.count], yields = Math.abs(bend) > CORNER && beside(me, -Math.sign(bend), all, track) ? GIVES_WAY : 1
  const brave = (math.mix(BRAVE[0], BRAVE[1], skill) + HELPS * math.clamp(nearest / FAR, -1, 1)) * yields
  return driveItself(me, racer.index, driver.lane, all, track, road, brave)
}

// It sees somebody pull out behind it, and moves over once.
function defend(driver: Competitor, me: Seen, all: readonly Seen[], track: map.Track, dt: number) {
  driver.guarding = Math.max(0, driver.guarding - dt); driver.tired = Math.max(0, driver.tired - dt)
  const attacker = all.find(other => {
    const meters = -ahead(me.along, other.along, track)
    return other.car !== me.car && !other.car.wrecked && meters > 5 && meters < MIRROR && Math.abs(other.offset - me.offset) > SAME_LANE * 0.7 && other.car.speed > me.car.speed - 1
  })
  driver.sees = attacker ? driver.sees + dt : 0
  if (!attacker || driver.tired > 0 || driver.sees < math.mix(REACTS[0], REACTS[1], driver.skill)) return
  driver.guard = Math.sign(attacker.offset - me.offset); driver.guarding = BLOCKS; driver.tired = BLOCKS + BLOCKS_AGAIN
}

// Behind somebody slower it loses its patience after a while, and overtakes.
function attack(driver: Competitor, me: Seen, all: readonly Seen[], track: map.Track, dt: number) {
  driver.trying = Math.max(0, driver.trying - dt)
  const slower = all.find(other => { const meters = ahead(me.along, other.along, track); return other.car !== me.car && !other.car.wrecked && meters > 2 && meters < 16 && Math.abs(other.offset - me.offset) < SAME_LANE })
  driver.stuck = slower ? driver.stuck + dt : 0
  if (!slower || driver.trying > 0 || driver.stuck < math.mix(PATIENCE[0], PATIENCE[1], driver.skill)) return
  driver.tries = slower.offset > 0.5 ? -1 : slower.offset < -0.5 ? 1 : Math.sin(me.along) > 0 ? 1 : -1
  driver.trying = TRIES; driver.stuck = 0
}

export const power = ({ skill, trying }: Competitor) => math.mix(POWER[0], POWER[1], skill) * (trying > 0 ? 1.25 : 1)

/** The pit lane, before the cars move. */
export function usePits(field: Competitor[], track: map.Track, road: Road, laps: number, dt: number) {
  field.forEach((driver, i) => {
    const { pit, car, racer } = driver
    pitStop.enter(pit, track, car, racer.index, racer.laps.length + 1 >= laps || !needsTires(driver, road))
    pitStop.drive(pit, track, car, 2 + i % ((track.pitLane?.boxes.length ?? 3) - 2), true, dt)
    if (pit.choosing > 0) pitStop.choose(pit, car, bestTire(road))
    const ready = pitStop.update(pit, dt)
    if (ready === 'dry' || ready === 'wet' || ready === 'snow') car.tire = ready
    if (pit.lane) driver.lane = track.halfWidth - 2
  })
}

/** After every step: count the way, and bring back cars that are wrecked or stuck. wrecks: who was wrecked before the step. */
export function update(field: Competitor[], wrecks: boolean[], everyone: readonly cars.Car[], track: map.Track, laps: number, seconds: number, dt: number) {
  field.forEach((driver, i) => {
    const { car, racer, pit } = driver
    race.follow(racer, track, car, laps, seconds, dt)
    if (car.wrecked > 0 || pit.lane) return
    racer.stuck = Math.abs(car.speed) < 2 || racer.wrongWay > 0 ? racer.stuck + dt : 0
    if (wrecks[i] || racer.stuck > STUCK_SECONDS) putBack(driver, everyone, track)
  })
}

function putBack(driver: Competitor, everyone: readonly cars.Car[], track: map.Track) {
  const { car, racer } = driver
  let along = racer.along, place = map.placeAt(track, along)
  for (let tries = 0; tries < 20 && everyone.some(other => other !== car && Math.hypot(other.x - place.x, other.z - place.z) < 12); tries++) place = map.placeAt(track, along -= 8)
  damage.renew(car)
  Object.assign(car, place, { speed: 15, vx: Math.sin(place.heading) * 15, vz: Math.cos(place.heading) * 15, turn: 0 })
  Object.assign(racer, { along, index: map.locate(track, place.x, place.z, -1).index, stuck: 0, wrongWay: 0 })
  Object.assign(driver, { lane: 0, guarding: 0, trying: 0 })
}
