import * as physics from '../../physics/api.ts'
import * as cars from '../car/api.ts'
import * as damage from '../car/damage/api.ts'
import { KINDS } from '../../games/api.ts'

/** From this speed between two cars, in meters per second, the one that gets hit spins out. */
export const HARD_HIT = 5
const BOUNCE = 0.5, EXTRA_SHOVE = 0.45, MOST_SHOVE = 9, HEAD_ON = 0.6, SIDEWAYS = 7, SAFE_SECONDS = 2.5, WINNER_SAFE_SECONDS = 1.5, CHEER_SECONDS = 1.6
/** Cars that are further apart than this, in meters, cannot touch. */
const TOO_FAR = 9

/** Lets two cars crash. The faster one wins: the other one is thrown away, and spins out when the hit is hard. */
export function crash(a: cars.Car, b: cars.Car) {
  if (Math.abs(a.x - b.x) > TOO_FAR || Math.abs(a.z - b.z) > TOO_FAR) return
  if (Math.abs(a.y - b.y) > 2) return                                       // One of them flies over the other
  const touch = closest(a, b), nx = touch.x / touch.distance, nz = touch.z / touch.distance          // From a to b
  const aSpeed = a.vx * nx + a.vz * nz, bSpeed = -(b.vx * nx + b.vz * nz)                             // How fast each one drives into the other
  const hit = physics.collide(a, b, KINDS[a.kind].SIZE.radius, BOUNCE, touch.apart)
  const aWins = aSpeed >= bSpeed, winner = aWins ? a : b, loser = aWins ? b : a
  const headOn = Math.min(aSpeed, bSpeed) > Math.max(aSpeed, bSpeed) * HEAD_ON
  damage.hurt(loser, hit); damage.hurt(winner, hit, headOn ? 1 : 0.4)
  a.bump = Math.max(a.bump, hit); b.bump = Math.max(b.bump, hit)
  if (hit < HARD_HIT) return
  const shove = Math.min(hit * EXTRA_SHOVE, MOST_SHOVE) * (aWins ? 1 : -1)
  loser.vx += nx * shove; loser.vz += nz * shove
  if (spinOut(loser, aWins ? touch.atB : touch.atA, nx * shove, nz * shove) && !headOn) { winner.cheer = CHEER_SECONDS; winner.safe = Math.max(winner.safe, WINNER_SAFE_SECONDS) }
  if (headOn) spinOut(winner, aWins ? touch.atA : touch.atB, -nx * shove, -nz * shove)
}

/** Lets a car spin out on something slippery. Returns false when it is safe. */
export function slip(car: cars.Car) {
  if (car.safe > 0 || car.spinning > 0) return false
  car.spin = car.steer > 0 ? -1 : 1
  car.spinning = cars.SPIN_SECONDS
  car.safe = cars.SPIN_SECONDS + SAFE_SECONDS
  return true
}

// A car that just spun out is safe for a moment, so nobody can be hit again and again.
function spinOut(car: cars.Car, at: number, pushX: number, pushZ: number) {
  if (car.safe > 0) return false
  const sideways = pushX * Math.cos(car.heading) - pushZ * Math.sin(car.heading)
  car.spin = Math.sign(sideways * (at || 1)) || 1                            // A push at the nose turns it one way, at the tail the other way
  car.spinning = cars.SPIN_SECONDS
  // It also flies to a side, often into somebody else
  car.vx -= Math.cos(car.heading) * car.spin * SIDEWAYS; car.vz += Math.sin(car.heading) * car.spin * SIDEWAYS
  car.safe = cars.SPIN_SECONDS + SAFE_SECONDS
  return true
}

// The two parts of two long cars that are nearest to each other. apart is seen from the middle of the cars.
function closest(a: cars.Car, b: cars.Car) {
  let best = { apart: { x: 0, z: 0 }, x: 0, z: 0, distance: Infinity, atA: 0, atB: 0 }
  const { reach } = KINDS[a.kind].SIZE
  for (const atA of [-reach, 0, reach]) for (const atB of [-reach, 0, reach]) {
    const apart = { x: Math.sin(b.heading) * atB - Math.sin(a.heading) * atA, z: Math.cos(b.heading) * atB - Math.cos(a.heading) * atA }
    const x = b.x - a.x + apart.x, z = b.z - a.z + apart.z, distance = Math.max(Math.hypot(x, z), 1e-6)
    if (distance < best.distance) best = { apart, x, z, distance, atA, atB }
  }
  return best
}
