import * as THREE from 'three'
import * as math from '../../math/api.ts'
import type { Car } from './car.ts'

const COUNT = 700
type Puff = { floor: number, x: number, y: number, z: number, vx: number, vy: number, vz: number, age: number, life: number, size: number }
const WATER = new THREE.Color('#dcecf8'), SMOKE = new THREE.Color('#f3efe6'), DIRT = new THREE.Color('#b99a63'), SNOW = new THREE.Color('#ffffff'), SPARKS = [new THREE.Color('#ffd21f'), new THREE.Color('#ff7a1a'), new THREE.Color('#fff6d8')], DARK = new THREE.Color('#3b373b'), GRAY = new THREE.Color('#9a969a'), SAND = new THREE.Color('#ecc078')

/** Round puffs behind the wheels: water on a wet road, smoke when sliding, dust on the grass. Only for looks. */
export function createPuffs() {
  const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ roughness: 1, transparent: true, opacity: 0.72 }), COUNT)
  mesh.frustumCulled = false
  const puffs: Puff[] = Array.from({ length: COUNT }, () => ({ floor: 0, x: 0, y: -9, z: 0, vx: 0, vy: 0, vz: 0, age: 1, life: 1, size: 0 }))
  const matrix = new THREE.Matrix4()
  let next = 0
  for (let i = 0; i < COUNT; i++) mesh.setColorAt(i, SMOKE)

  function add(car: Car, color: THREE.Color, size: number, up: number) {
    const fx = Math.sin(car.heading), fz = Math.cos(car.heading), side = Math.random() < 0.5 ? -1 : 1, spread = () => (Math.random() - 0.5)
    const puff = puffs[next]
    puff.x = car.x - fx * 1.7 - fz * side * 1.05 + spread() * 0.3; puff.z = car.z - fz * 1.7 + fx * side * 1.05 + spread() * 0.3; puff.y = car.y + 0.15; puff.floor = car.y
    puff.vx = car.vx * 0.35 - fz * side * 1.6 + spread() * 2; puff.vz = car.vz * 0.35 + fx * side * 1.6 + spread() * 2; puff.vy = up * (0.6 + Math.random())
    puff.age = 0; puff.life = 0.45 + Math.random() * 0.45; puff.size = size * (0.6 + Math.random() * 0.7)
    mesh.setColorAt(next, color)
    mesh.instanceColor!.needsUpdate = true
    next = (next + 1) % COUNT
  }
  /** Sparks and smoke that fly to all sides. */
  function burst(car: Car, hit: number) {
    for (let i = 0; i < Math.min(50, 10 + hit * 3); i++) {
      const puff = puffs[next], way = Math.random() * Math.PI * 2, fast = 3 + Math.random() * 7
      Object.assign(puff, { x: car.x, floor: car.y, y: car.y + 0.7, z: car.z, vx: car.vx * 0.5 + Math.sin(way) * fast, vz: car.vz * 0.5 + Math.cos(way) * fast, vy: 1.5 + Math.random() * 4, age: 0, life: 0.4 + Math.random() * 0.5, size: 0.08 + Math.random() * 0.2 })
      mesh.setColorAt(next, i % 4 ? SPARKS[i % 3] : SMOKE)
      next = (next + 1) % COUNT
    }
    mesh.instanceColor!.needsUpdate = true
  }
  /** Smoke or a flame that rises from the engine. */
  function rise(car: Car, color: THREE.Color, size: number, up: number) {
    const spread = () => (Math.random() - 0.5) * 1.1
    Object.assign(puffs[next], { x: car.x - Math.sin(car.heading) * 1.1 + spread(), floor: car.y, y: car.y + 0.8, z: car.z - Math.cos(car.heading) * 1.1 + spread(), vx: car.vx * 0.86 + spread(), vz: car.vz * 0.86 + spread(), vy: up * (0.7 + Math.random() * 0.6), age: 0, life: 0.5 + Math.random() * 0.6, size: size * (0.6 + Math.random() * 0.7) })
    mesh.setColorAt(next, color)
    mesh.instanceColor!.needsUpdate = true
    next = (next + 1) % COUNT
  }
  /** A big ball of fire and smoke. */
  function explode(car: Car) {
    for (let i = 0; i < 170; i++) {
      const way = Math.random() * Math.PI * 2, fast = 2 + Math.random() * 11, smoke = i % 3 === 0
      Object.assign(puffs[next], { x: car.x, floor: car.y, y: car.y + 0.8, z: car.z, vx: Math.sin(way) * fast, vz: Math.cos(way) * fast, vy: 2 + Math.random() * 9, age: 0, life: (smoke ? 1.2 : 0.6) + Math.random() * 0.8, size: 0.3 + Math.random() * 0.55 })
      mesh.setColorAt(next, smoke ? DARK : SPARKS[i % 2])
      next = (next + 1) % COUNT
    }
    mesh.instanceColor!.needsUpdate = true
  }
  const bumps: number[] = [], wrecks: boolean[] = []
  function update(cars: Car[], wetness: number, snow: number, dt: number) {
    cars.forEach((car, i) => {
      if (car.bump > (bumps[i] ?? 0) + 3 && dt > 0) burst(car, car.bump)
      bumps[i] = car.bump
      if (car.wrecked > 0 && wrecks[i] === false) explode(car)
      wrecks[i] = car.wrecked > 0
    })
    for (const car of cars) {
      const speed = Math.abs(car.speed), chance = (perSecond: number) => Math.random() < perSecond * dt
      const hot = car.burning > 0 || car.wrecked > 0
      if (hot) for (let i = 0; i < 2; i++) if (chance(55)) rise(car, SPARKS[Math.random() < 0.4 ? 0 : 1], 0.24, 4)
      if (hot ? chance(40) : car.damage > 0.35 && chance(car.damage * 26)) rise(car, car.damage > 0.65 ? DARK : GRAY, 0.12 + car.damage * 0.14, 2.8)
      if (car.wrecked > 0) continue
      if (car.air > 0.1) continue
      if (car.wear >= 1 && speed > 3 && chance(45)) add(car, DARK, 0.24, 1.6)                        // A burst tire
      if (car.kind === 'truck') { if (speed > 5 && chance(30 + speed)) add(car, SAND, 0.34 + speed * 0.004, 2) }
      else if (car.onGrass && speed > 3) { if (chance(45)) add(car, snow > 40 ? SNOW : DIRT, 0.26, 1.6) }
      else {
        if (wetness > 18 && snow < 40 && speed > 8) for (let i = 0; i < 2; i++) if (chance(wetness * 0.9 * math.clamp(speed / 35))) add(car, WATER, 0.08 + wetness * 0.0011, 3.2)
        if (car.slide > 0.25 || (car.push > 14 && speed < 14)) if (chance(80)) add(car, snow > 40 ? SNOW : wetness > 30 ? WATER : SMOKE, 0.24, 1)
      }
    }
    puffs.forEach((puff, i) => {
      if (puff.age >= puff.life) return mesh.setMatrixAt(i, matrix.makeScale(0, 0, 0))
      puff.age += dt
      puff.vy -= 4 * dt
      puff.x += puff.vx * dt; puff.z += puff.vz * dt; puff.y = Math.max(puff.floor + 0.08, puff.y + puff.vy * dt)
      const t = math.clamp(puff.age / puff.life), size = puff.size * (0.5 + t) * (1 - t ** 3)
      mesh.setMatrixAt(i, matrix.makeScale(size, size, size).setPosition(puff.x, puff.y, puff.z))
    })
    mesh.instanceMatrix.needsUpdate = true
  }
  return { root: mesh, update }
}
