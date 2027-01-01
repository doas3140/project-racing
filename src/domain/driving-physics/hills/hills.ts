import * as math from '../../math/api.ts'
import type { Car } from '../car/api.ts'

export type Ground = (x: number, z: number) => number
/** Things fall a little faster than in real life, so a jump is not too long. */
const FALL = 13, DOWNHILL = 9.8, REACH = 1.2, SOFTEST_LANDING = 4, STEEPEST = 0.55

/** Puts a car on the ground. */
export const settle = (car: Car, ground: Ground | undefined) => { Object.assign(car, { y: ground?.(car.x, car.z) ?? 0, vy: 0, air: 0, pitch: 0, roll: 0 }) }

const slope = (rise: number) => math.clamp(rise / (2 * REACH), -STEEPEST, STEEPEST)

/** Lets a car go up and down with the ground. When the ground falls away faster than the car does, it flies. */
export function follow(car: Car, ground: Ground, dt: number) {
  const { x, z } = car, here = ground(x, z)
  const slopeX = slope(ground(x + REACH, z) - ground(x - REACH, z)), slopeZ = slope(ground(x, z + REACH) - ground(x, z - REACH))
  // Looking back and not ahead, so the end of a ramp does not pull the car down before it jumps
  const fast = Math.hypot(car.vx, car.vz), back = fast < 1 ? 0 : REACH / fast
  const climb = back ? math.clamp((here - ground(x - car.vx * back, z - car.vz * back)) / back, -STEEPEST * fast, STEEPEST * fast) : 0
  car.vy -= FALL * dt
  car.y += car.vy * dt
  const fx = Math.sin(car.heading), fz = Math.cos(car.heading)
  if (car.y <= here) {
    const landing = climb - car.vy
    if (car.air > 0.2 && landing > SOFTEST_LANDING) car.bump = Math.max(car.bump, Math.min(2.9, landing * 0.3))
    car.y = here; car.vy = climb; car.air = 0
    car.vx -= DOWNHILL * slopeX * dt; car.vz -= DOWNHILL * slopeZ * dt
    car.pitch = math.ease(car.pitch, Math.atan(slopeX * fx + slopeZ * fz), 11, dt)
    car.roll = math.ease(car.roll, Math.atan(slopeZ * fx - slopeX * fz), 11, dt)
  } else {
    car.air += dt
    car.pitch = math.ease(car.pitch, Math.atan2(car.vy, Math.max(8, Math.abs(car.speed))) * 0.7, 2, dt)
    car.roll = math.ease(car.roll, 0, 1.5, dt)
  }
}
