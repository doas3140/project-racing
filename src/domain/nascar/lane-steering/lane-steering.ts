import type { Road } from '../../conditions/road/road.ts'
import type { Car, Pedals } from '../../driving-physics/car/api.ts'
import * as tires from '../../driving-physics/car/tires/api.ts'
import * as help from '../../driving-physics/driving-help/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'

/** The player chooses a lane, and the car steers itself.
 * lane: where it should drive, in meters to the right of the middle, or null until it drives by itself. wide: how many meters it is carried outwards, because it is too fast.
 * turning: seconds in this turn, good: how many of them at the perfect speed. boost: seconds of extra power after a perfect turn. */
export type Steering = { lane: number | null, wide: number, turning: number, good: number, boost: number }
export const create = (): Steering => ({ lane: null, wide: 0, turning: 0, good: 0, boost: 0 })

/** Holding the stick moves the lane this many meters to the side every second. */
const SIDEWAYS = 12
/** The lane stays this far away from the edge of the road. Only into the pits it may go further. */
const EDGE = 1.7, PIT_LANE = 2
/** New tires on a dry road hold this much in a turn, in meters per second every second. */
const HOLD = 30
/** Every meter per second every second too much carries the car outwards this fast. When it is slow enough, it comes back. */
const CARRIED = 0.55, COMES_BACK = 5
/** From this bend on it is a turn, and the screen looks this many meters ahead. */
const TURN = 0.006, LOOK_AHEAD = 110
/** How close to the perfect speed is good, how much of a turn must be good, and the shortest turn that counts, in seconds. */
const CLOSE = 0.06, MOSTLY = 0.6, SHORTEST = 2
const BOOST_SECONDS = 1.5, BOOST_POWER = 1.5

const grip = (car: Car, road: Road) => tires.worn(car.wear) * tires.grip(car.tire, road.wetness, road.temperature, road.snow)
const bendAt = (track: map.Track, along: number) => track.bend[((Math.round(along / track.step) % track.count) + track.count) % track.count]
// A lane further outside has a bigger radius, so it is longer but faster.
const fastest = (bend: number, lane: number, holds: number) => Math.sqrt(HOLD * holds * (1 / Math.abs(bend) + Math.sign(bend) * lane))

/** The fastest speed that stays in its lane, in the turn here or right ahead. Null on a straight: nothing to think about. */
export function perfectSpeed({ lane }: Steering, car: Car, along: number, road: Road, track: map.Track) {
  let bend = 0
  for (let meters = 0; meters <= LOOK_AHEAD; meters += 5) { const there = bendAt(track, along + meters); if (Math.abs(there) > Math.abs(bend)) bend = there }
  return Math.abs(bend) < TURN ? null : fastest(bend, lane ?? 0, grip(car, road))
}
/** What the screen shows. perfect: the speed for the turn here or right ahead. off: how much faster than that the car is, as a share. Both are null on a straight. */
export function look(state: Steering, car: Car, along: number, road: Road, track: map.Track) {
  const perfect = perfectSpeed(state, car, along, road, track), off = perfect === null ? null : car.speed / perfect - 1
  return { perfect, off, good: off !== null && Math.abs(off) < CLOSE, wide: state.wide > 1, cheer: state.boost > 0 }
}
export const isTurning = (track: map.Track, along: number) => Math.abs(bendAt(track, along)) > TURN

/** Turns what the player wants into steering. road: how it is right here. toPits: the pit lane is open right here. */
export function drive(state: Steering, car: Car, { along, index }: { along: number, index: number }, wish: Pedals, track: map.Track, road: Road, toPits: boolean, dt: number): Pedals {
  const most = track.halfWidth - EDGE
  state.lane ??= math.clamp(map.locate(track, car.x, car.z, index).offset, -most, most)
  // A lane next to the pits slowly goes back to the road
  if (wish.steer || Math.abs(state.lane) > most) state.lane = math.clamp(state.lane + (wish.steer || -Math.sign(state.lane)) * SIDEWAYS * dt, -most, toPits && wish.steer > 0 ? track.halfWidth + PIT_LANE : Math.max(most, state.lane - SIDEWAYS * dt))

  const bend = bendAt(track, along), tooMuch = car.speed ** 2 * Math.abs(bend) / (1 + bend * state.lane) - HOLD * grip(car, road)
  state.wide = Math.abs(bend) > TURN && tooMuch > 0 ? Math.min(state.wide + tooMuch * CARRIED * dt, track.wall + most) : math.approach(state.wide, 0, COMES_BACK * dt)

  state.boost = Math.max(0, state.boost - dt)
  if (Math.abs(bend) > TURN) {
    state.turning += dt
    if (Math.abs(car.speed / fastest(bend, state.lane, grip(car, road)) - 1) < CLOSE) state.good += dt
  } else {
    if (state.turning > SHORTEST && state.good / state.turning > MOSTLY) state.boost = BOOST_SECONDS
    state.turning = state.good = 0
  }
  const goal = math.clamp(state.lane + Math.sign(bend) * state.wide, -track.wall, track.wall)
  const steer = help.steerTo(car, map.placeAt(track, along + 7 + Math.max(0, car.speed) * 0.32, goal))
  return { ...wish, steer: car.speed < -0.5 ? -steer : steer }
}

/** Does the player steer off the road, into the pit lane? */
export const wantsPits = ({ lane }: Steering, track: map.Track) => lane !== null && lane > track.halfWidth

/** The crew, a crash or a rescue moved the car. It goes on from wherever it is then. */
export const letGo = (state: Steering) => Object.assign(state, create())
export const power = ({ boost }: Steering) => boost > 0 ? BOOST_POWER : 1
