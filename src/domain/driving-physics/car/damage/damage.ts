import * as math from '../../../math/api.ts'
import type { Car } from '../car.ts'

/** A broken car burns this long before it blows up, and is gone this long before it comes back. In seconds. */
export const BURN_SECONDS = 3, WRECK_SECONDS = 3.5
/** Hits softer than this, in meters per second, break nothing. */
export const SOFTEST = 5
const HARDEST = 25, BLAST = 25, SAFE_SECONDS = 2.5

/** Breaks a car a little more. Call it before the car's bump changes, so one long crash counts once. share: how much of the hit this car gets. */
export function hurt(car: Car, hit: number, share = 1) {
  if (hit < SOFTEST || hit < car.bump + 2 || car.safe > 0 || car.burning > 0 || car.wrecked > 0) return
  car.damage = Math.min(1, car.damage + share * (0.08 + Math.min(hit, HARDEST) * 0.01))
  if (car.damage > 0.999) { car.damage = 1; car.burning = BURN_SECONDS }
}

/** How much of its engine power a car still has. */
export const power = (car: Car) => car.burning > 0 ? 0.65 : 1 - 0.15 * car.damage

/** Lets a burning car burn, and blows it up at the end. */
export function burn(car: Car, dt: number) {
  if (car.burning <= 0) return
  car.burning = Math.max(0, car.burning - dt)
  if (car.burning > 0) return
  Object.assign(car, { wrecked: WRECK_SECONDS, bump: BLAST, spinning: 0, cheer: 0, push: 0, turn: 0, slide: 0, speed: 0 })
}

/** A wreck only rolls out. */
export function rollOut(car: Car, dt: number) {
  car.wrecked = Math.max(0, car.wrecked - dt)
  car.vx = math.ease(car.vx, 0, 2.5, dt); car.vz = math.ease(car.vz, 0, 2.5, dt)
  car.x += car.vx * dt; car.z += car.vz * dt
  car.bump = math.ease(car.bump, 0, 5, dt)
}

/** The crew repairs everything, and puts out a fire. */
export const repair = (car: Car) => { Object.assign(car, { damage: 0, burning: 0 }) }

/** Makes a car like new. Nobody can hurt it for a moment. */
export const renew = (car: Car) => { Object.assign(car, { damage: 0, burning: 0, wrecked: 0, spinning: 0, bump: 0, slide: 0, steer: 0, safe: SAFE_SECONDS }) }
