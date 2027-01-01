import * as THREE from 'three'
import * as math from '../../math/api.ts'
import type { Car } from '../../driving-physics/car/car.ts'
import type { View } from '../../driving-physics/car/kinds/api.ts'

/** A camera behind a car. It turns a little later than the car, opens up at high speed, and stays above the ground. */
export function createChaseCamera(view: View, ground: (x: number, z: number) => number = () => 0) {
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 2400)
  let heading: number | null = null, shake = 0, high = 0, around = 0
  // beside: look from the left, to see the crew at the wheels
  function follow(car: { x: number, y: number, z: number, heading: number, vx: number, vz: number, speed: number, bump: number, spinning: number }, seconds: number, dt: number, beside = false) {
    // The camera does not spin with the car
    const still = heading ?? car.heading, moving = car.spinning > 0 ? (Math.hypot(car.vx, car.vz) > 3 ? still + math.wrapAngle(Math.atan2(car.vx, car.vz) - still) * 0.3 : still) : Math.abs(car.speed) > 4 && car.speed > 0 ? car.heading + math.wrapAngle(Math.atan2(car.vx, car.vz) - car.heading) * 0.5 : car.heading
    heading = heading === null ? moving : heading + math.wrapAngle(moving - heading) * (1 - Math.exp(-7 * dt))
    shake = math.ease(shake, Math.min(car.bump, 10) * 0.02, 18, dt)
    around = math.ease(around, beside ? 1 : 0, 5, dt)
    const way = heading - around * 0.85, fx = Math.sin(way), fz = Math.cos(way), fast = math.clamp(Math.abs(car.speed) / 70), back = view.back + fast * 0.9 + around * 1.7
    high = Math.abs(car.y - high) > 30 ? car.y : math.ease(high, car.y, 9, dt)
    const x = car.x - fx * back, z = car.z - fz * back
    camera.position.set(x + Math.sin(seconds * 61) * shake, Math.max(high + view.up, ground(x, z) + view.up * 0.6) + fast * 0.15 + Math.sin(seconds * 53) * shake, z)
    camera.lookAt(car.x + fx * 5 * (1 - around), high + view.up * (0.42 - around * 0.12), car.z + fz * 5 * (1 - around))
    camera.fov = 60 + fast * 14
  }
  return { camera, follow }
}

/** Shows the front of both cars on the grid while the menu is open. */
export function showGrid(camera: THREE.PerspectiveCamera, cars: Pick<Car, 'x' | 'y' | 'z' | 'heading'>[], view: View, seconds: number) {
  const far = 12.4 * (1 + (view.back / 6.7 - 1) * 0.8), up = view.up / 2.95, { y } = cars[0]
  const x = (cars[0].x + cars[1].x) / 2, z = (cars[0].z + cars[1].z) / 2, angle = cars[0].heading + Math.sin(seconds * 0.16) * 0.22
  camera.position.set(x + Math.sin(angle) * far, y + 2.5 * up, z + Math.cos(angle) * far)
  camera.lookAt(x, y - 0.35 * up, z)
  camera.fov = 42
}
