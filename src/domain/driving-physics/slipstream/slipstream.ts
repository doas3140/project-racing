import * as math from '../../math/api.ts'
import type { Car } from '../car/api.ts'

/** It works up to this many meters behind another car, and this many meters to the side of it. */
const FAR = 38, WIDE = 2.8, SLOWEST = 20, TOO_HIGH = 2

/** How much a car hides from the wind behind one of the others, from 0 to 1. */
export function behind(car: Car, others: readonly Car[]) {
  if (car.speed < SLOWEST) return 0
  const fx = Math.sin(car.heading), fz = Math.cos(car.heading)
  let most = 0
  for (const other of others) {
    if (other === car || other.wrecked > 0 || other.speed < SLOWEST || Math.abs(other.y - car.y) > TOO_HIGH) continue
    const x = other.x - car.x, z = other.z - car.z, ahead = x * fx + z * fz, side = Math.abs(z * fx - x * fz)
    if (ahead < 3 || ahead > FAR || side > WIDE) continue
    most = Math.max(most, math.smoothstep(FAR, 12, ahead) * math.smoothstep(WIDE, 1.2, side))
  }
  return most
}

/** It takes a moment to build up, and stays a little when you pull out to overtake. */
export const update = (car: Car, others: readonly Car[], dt: number) => {
  const now = behind(car, others)
  car.slipstream = math.ease(car.slipstream, now, now > car.slipstream ? 3 : 0.9, dt)
}
