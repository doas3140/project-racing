import type { Solid } from '../../map/api.ts'
import * as cars from '../car/api.ts'
import * as damage from '../car/damage/api.ts'
import { KINDS } from '../../games/api.ts'
import { slip } from './crashing.ts'

/** How much speed comes back from a rock, and how hard a hit must be to spin the car. In meters per second. */
const BOUNCE = 0.35, SPINS = 17, CAR_SHARE = 0.72, FLIES_OVER = 1.5

/** A car that drives into a rock or a tree is stopped and breaks. It can fly over when it is high enough. */
export function hitRocks(car: cars.Car, rocks: readonly Solid[]) {
  const { radius, reach } = KINDS[car.kind].SIZE, fx = Math.sin(car.heading), fz = Math.cos(car.heading)
  for (const rock of rocks) {
    if (Math.abs(rock.x - car.x) > 9 || Math.abs(rock.z - car.z) > 9 || car.y - rock.y > (rock.high ?? FLIES_OVER)) continue
    for (const part of [reach, 0, -reach]) {
      const x = car.x + fx * part - rock.x, z = car.z + fz * part - rock.z, far = Math.max(Math.hypot(x, z), 1e-6), deep = rock.radius * 0.9 + radius * CAR_SHARE - far
      if (deep <= 0) continue
      const nx = x / far, nz = z / far, into = -(car.vx * nx + car.vz * nz)
      car.x += nx * deep; car.z += nz * deep
      if (into <= 0) continue
      const bounce = into > 4 ? 1 + BOUNCE : 1                                 // Pushing against a rock does not bounce
      car.vx += nx * into * bounce; car.vz += nz * into * bounce
      damage.hurt(car, into, 0.9)
      if (into > SPINS) slip(car)
      car.bump = Math.max(car.bump, into)
    }
  }
}
