import * as cars from '../../../driving-physics/car/api.ts'
import * as crashing from '../../../driving-physics/crashing/api.ts'
import type { Track } from '../../../map/api.ts'
import * as math from '../../../math/api.ts'
import type { Racer } from '../../../race/api.ts'

/** When one car of a pack loses control, the others around it crash too.
 * nerves: how nervous each player makes the pack by driving in the middle of it, from 0 to 1. At 1 somebody makes a mistake.
 * falling: the cars that lose control next, and in how many seconds. crashed: how many already did. along: where it started. seconds: since then, or null when there is none. pause: until the next one can come. */
export type PileUp = { nerves: number[], falling: { rival: number, seconds: number }[], crashed: number, along: number, seconds: number | null, pause: number }
export const create = (): PileUp => ({ nerves: [0, 0], falling: [], crashed: 0, along: 0, seconds: null, pause: 15 })

/** A player with a car of the pack this close in front and another one this close behind is in the middle. */
const MIDDLE = 24
/** The pack makes a mistake after this many seconds with a player in the middle, and forgets about it this fast. */
const PATIENCE = 7, CALMS_DOWN = 5
/** From here on the screen warns. */
export const NERVOUS = 0.35
/** Cars this close to the first one crash too, and it goes through the pack this fast, in meters per second. */
const REACH = 45, SPREADS = 32
/** It is a big one from this many cars on. Then the pace car comes, after this many seconds. */
const BIG = 3, LASTS = 3.5, PAUSE = 25
/** What a car that loses control keeps of its speed, how hard it goes to the side, and how broken it is. */
const KEEPS = 0.62, SIDEWAYS = 7, BROKEN = 0.45

type Entry = { car: cars.Car, racer: Racer }

/** Meters along the road from one to the other, the short way around. */
const apart = (from: number, to: number, { length }: Track) => { const meters = (((to - from) % length) + length) % length; return meters > length / 2 ? meters - length : meters }

/** One step. players: null for somebody who doesn't race right now. Returns true at the end of a big one. */
export function update(state: PileUp, players: (Entry | null)[], rivals: Entry[], track: Track, dt: number, random = Math.random) {
  if (state.seconds !== null) {
    state.seconds += dt
    for (const next of state.falling) if ((next.seconds -= dt) <= 0 && lose(rivals[next.rival].car, random)) state.crashed++
    state.falling = state.falling.filter(({ seconds }) => seconds > 0)
    if (state.seconds < LASTS) return false
    const big = state.crashed >= BIG
    Object.assign(state, create(), { pause: PAUSE })
    return big
  }
  state.pause = Math.max(0, state.pause - dt)
  const driving = rivals.map(({ car }) => car.wrecked === 0 && car.spinning === 0)
  let first = -1
  players.forEach((player, i) => {
    const meters = rivals.map(({ racer }, k) => player && driving[k] ? apart(player.racer.along, racer.along, track) : Infinity)
    const ahead = meters.filter(far => far >= 0 && far < MIDDLE), middle = ahead.length > 0 && meters.some(far => far < 0 && far > -MIDDLE)
    state.nerves[i] = math.clamp(state.nerves[i] + (middle && state.pause === 0 ? dt / PATIENCE : -dt / CALMS_DOWN))
    if (state.nerves[i] === 1) first = meters.indexOf(Math.min(...ahead))
  })
  // Somebody was pushed, or drove through oil
  if (first < 0 && state.pause === 0) first = rivals.findIndex(({ car }) => car.spinning > cars.SPIN_SECONDS - dt * 1.5)
  if (first < 0) return false
  const { along } = rivals[first].racer
  state.seconds = 0; state.crashed = 0; state.along = along; state.nerves = state.nerves.map(() => 0)
  state.falling = rivals.flatMap(({ racer }, rival) => { const far = Math.abs(apart(along, racer.along, track)); return far < REACH ? [{ rival, seconds: far / SPREADS + random() * 0.3 * Math.sign(far) }] : [] })
  return false
}

/** Something else happens on the track, so the pack forgets about the players. */
export const calm = (state: PileUp, dt: number) => { state.nerves = state.nerves.map(nerves => math.clamp(nerves - dt / CALMS_DOWN)) }

/** The car spins, and slides across the road. */
function lose(car: cars.Car, random: () => number) {
  if (car.wrecked > 0) return false
  if (car.spinning > 0) return true                                          // Somebody hit it already
  car.safe = 0
  crashing.slip(car)
  const side = (random() < 0.5 ? -1 : 1) * SIDEWAYS * (0.5 + random() / 2)
  car.vx = car.vx * KEEPS + Math.cos(car.heading) * side; car.vz = car.vz * KEEPS - Math.sin(car.heading) * side
  car.damage = Math.max(car.damage, BROKEN)
  return true
}

/** Meters until the place where it started, for somebody who is shortly before it. Otherwise null. */
export function metersTo({ along, seconds }: PileUp, from: number, track: Track) {
  const meters = apart(from, along, track)
  return seconds !== null && meters > -20 && meters < 350 ? Math.max(0, meters) : null
}
