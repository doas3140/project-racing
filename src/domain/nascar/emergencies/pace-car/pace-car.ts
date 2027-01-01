import type { Pedals } from '../../../driving-physics/car/api.ts'
import * as math from '../../../math/api.ts'

/** Comes out after an accident. Everybody slows down behind it, so the one behind can catch up. along: meters like a racer, offset: to the right of the middle.
 * seconds: since it came out. green: seconds since the race goes on, or null while it still leads.
 * leader: the player who is first. It has to remember that, because next to each other nobody can see it. */
export type PaceCar = { along: number, offset: number, speed: number, seconds: number, green: number | null, leader: number }

const IN_FRONT = 190, SPEED = 28, LEAVE_SPEED = 75, LEAST_SECONDS = 9, MOST_SECONDS = 22, TOGETHER = 32
/** It waits on the grass on the inside, and changes this many meters to the side every second. */
const INSIDE = -13.4, SIDEWAYS = 5
/** It waits for the first player: this slowly, until they are this close. */
const WAITS = 17, NEAR = 45
/** Gaps in a row behind it, in meters, and the fastest anybody may drive to catch up. The first player has nobody to catch up with. */
const GAP = 16, GAP_BETWEEN = 10, CATCH_UP = 54, FIRST = 34
/** Without gas a car still lines up by itself, up to this speed. */
const ROLLS = 40
/** For the restart, the players choose a side. On different sides they start next to each other, and on the same side one behind the other.
 * Meters to the right of the middle, how far apart they are then at least, and how much the second one still stays behind. */
export const SIDES = { inside: -4.5, outside: 4.5 }
const NEXT_TO = 5, LEVEL = 2
const nextTo = (a: number, b: number) => Math.abs(a - b) > NEXT_TO
/** What you decided helps this long after the green flag. */
export const RESTART_SECONDS = 5

/** alongs: of all players. */
export const create = (alongs: number[]): PaceCar => ({ along: Math.max(...alongs) + IN_FRONT, offset: INSIDE, speed: SPEED, seconds: 0, green: null, leader: alongs.indexOf(Math.max(...alongs)) })

/** One step. racers: the players that still race, and whether they still choose a side. Returns true when it is gone and the restart is over. */
export function update(car: PaceCar, racers: { along: number, offset: number, choosing: boolean }[], dt: number) {
  const alongs = racers.map(({ along }) => along), leader = Math.max(...alongs), gap = car.along - leader, [a, b] = racers
  const ready = !racers.some(({ choosing }) => choosing) && leader - Math.min(...alongs) < (b && nextTo(a.offset, b.offset) ? LEVEL + 4 : TOGETHER)
  car.seconds += dt
  if (car.green !== null) car.green += dt
  else if (car.seconds > MOST_SECONDS || (car.seconds > LEAST_SECONDS && ready && gap < GAP * 3)) car.green = 0
  // Nobody can drive into it or past it: when somebody comes too close, it drives faster
  car.speed = math.approach(car.speed, car.green === null ? gap > NEAR ? WAITS : SPEED + Math.max(0, GAP + 6 - gap) * 3 : LEAVE_SPEED, 40 * dt)
  car.along += car.speed * dt
  car.offset = math.approach(car.offset, car.green === null ? 0 : INSIDE, SIDEWAYS * dt)
  return (car.green ?? 0) > RESTART_SECONDS
}

/** Nobody may pass anybody behind the pace car, and nobody can block the others by stopping.
 * offset: where this car is, in meters to the right of the middle. first: is this the player who leads the race? inFront: how many meters further and how fast every car in front is, and whether it is the pace car or a player. */
export function obey(pedals: Pedals, speed: number, offset: number, first: boolean, inFront: { meters: number, speed: number, offset: number, kind: 'pace' | 'player' | 'pack' }[]): Pedals {
  const gap = (car: typeof inFront[number]) => car.kind === 'pace' ? GAP : car.kind === 'player' && nextTo(car.offset, offset) ? LEVEL : GAP_BETWEEN
  const most = math.clamp(Math.min(...inFront.map(car => car.speed + (car.meters - gap(car)) * 0.5)), 0, first ? FIRST : CATCH_UP)
  if (speed > most + 1) return { ...pedals, gas: 0, brake: Math.max(pedals.brake, math.clamp((speed - most) / 12, 0.05, 0.7)) }
  if (speed < Math.min(most, ROLLS) - 1) return { ...pedals, gas: Math.max(pedals.gas, 0.7), brake: 0 }
  return speed > most - 1 ? { ...pedals, gas: Math.min(pedals.gas, 0.3) } : pedals
}
