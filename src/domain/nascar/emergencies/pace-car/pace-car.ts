import type { Pedals } from '../../../driving-physics/car/api.ts'
import * as math from '../../../math/api.ts'

/** Comes out after an accident. Everybody slows down behind it, so the one behind can catch up. along: meters like a racer, offset: to the right of the middle.
 * seconds: since it came out. green: seconds since the race goes on, or null while it still leads. */
export type PaceCar = { along: number, offset: number, speed: number, seconds: number, green: number | null }

const IN_FRONT = 190, SPEED = 30, LEAVE_SPEED = 75, LEAST_SECONDS = 9, MOST_SECONDS = 17, TOGETHER = 32
/** It waits on the grass on the inside, and changes this many meters to the side every second. */
const INSIDE = -13.4, SIDEWAYS = 5
/** Gaps in a row behind it, in meters, and the fastest anybody may drive to catch up. */
const GAP = 16, GAP_BETWEEN = 10, CATCH_UP = 54
/** What you decided helps this long after the green flag. */
export const RESTART_SECONDS = 5

export const create = (leader: number): PaceCar => ({ along: leader + IN_FRONT, offset: INSIDE, speed: SPEED, seconds: 0, green: null })

/** One step. alongs: of the players that still race. Returns true when it is gone and the restart is over. */
export function update(car: PaceCar, alongs: number[], dt: number) {
  const leader = Math.max(...alongs), gap = car.along - leader
  car.seconds += dt
  if (car.green !== null) car.green += dt
  else if (car.seconds > MOST_SECONDS || (car.seconds > LEAST_SECONDS && leader - Math.min(...alongs) < TOGETHER && gap < GAP * 3)) car.green = 0
  // Nobody can drive into it or past it: when somebody comes too close, it drives faster
  car.speed = math.approach(car.speed, car.green === null ? SPEED + Math.max(0, GAP + 6 - gap) * 3 : LEAVE_SPEED, 40 * dt)
  car.along += car.speed * dt
  car.offset = math.approach(car.offset, car.green === null ? 0 : INSIDE, SIDEWAYS * dt)
  return (car.green ?? 0) > RESTART_SECONDS
}

/** Nobody may pass anybody behind the pace car, and nobody can block the others by stopping.
 * inFront: how many meters further and how fast every car in front is, and whether it is the pace car. */
export function obey(pedals: Pedals, speed: number, inFront: { meters: number, speed: number, paceCar?: boolean }[]): Pedals {
  const most = math.clamp(Math.min(...inFront.map(car => car.speed + (car.meters - (car.paceCar ? GAP : GAP_BETWEEN)) * 0.5)), 0, CATCH_UP)
  if (speed > most + 1) return { ...pedals, gas: 0, brake: Math.max(pedals.brake, math.clamp((speed - most) / 12, 0.05, 0.7)) }
  if (speed < Math.min(most, SPEED) - 3) return { ...pedals, gas: Math.max(pedals.gas, 0.7), brake: 0 }
  return speed > most - 1 ? { ...pedals, gas: Math.min(pedals.gas, 0.3) } : pedals
}
