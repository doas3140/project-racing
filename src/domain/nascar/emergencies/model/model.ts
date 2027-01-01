import * as THREE from 'three'
import * as style from '../../../design/art-style/cartoon-kart/api.ts'
import * as cars from '../../../driving-physics/car/api.ts'
import * as map from '../../../map/api.ts'
import * as math from '../../../math/api.ts'
import { type Emergencies, type Emergency, wrecks } from '../emergencies.ts'

const SPOTS = 70, CONES = 7, DROPS = 26, CLOUDS = 12

function cone() {
  const orange = style.paint('#ff6a10', 0.6), white = style.paint('#fff8ec', 0.6), part = (low: number, high: number, bottom: number, top: number, material: THREE.Material) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, high - low, 16).translate(0, (low + high) / 2, 0), material)
    mesh.castShadow = true
    return mesh
  }
  return style.group(style.block([0.8, 0.1, 0.8], [0, 0.05, 0], orange, 0.03), part(0.1, 0.4, 0.32, 0.24, orange), part(0.4, 0.7, 0.24, 0.16, white), part(0.7, 1.1, 0.16, 0.06, orange))
}

/** Puddles, a fountain, broken cars with smoke, and cones that show from far away where it is. It only reads the state. */
export function createModel(track: map.Track) {
  const round = new THREE.CylinderGeometry(1, 1, 0.02, 26)
  const fuel = new THREE.InstancedMesh(round, new THREE.MeshStandardMaterial({ color: '#2b1540', roughness: 0.32, metalness: 0.1 }), SPOTS)
  const water = new THREE.InstancedMesh(round, new THREE.MeshStandardMaterial({ color: '#4aa8ee', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.7, depthWrite: false }), SPOTS)
  fuel.frustumCulled = water.frustumCulled = false
  fuel.receiveShadow = true
  const cones = Array.from({ length: CONES }, cone)
  const red = style.paint('#e02a1c', 0.45), steel = style.paint('#b9c3cc', 0.35, 0.5)
  const barrels = style.group(...[[0, 0], [1.3, 0.5], [0.4, 1.5]].map(([x, z]) => { const barrel = style.group(style.disc(0.5, 1.3, [0, 0, 0], red), style.disc(0.53, 0.12, [0, 0, 0], steel)); barrel.position.set(x, 0.53, z); barrel.rotation.y = x * 2; return barrel }))
  const drop = new THREE.SphereGeometry(0.22, 10, 8), drops = new THREE.InstancedMesh(drop, style.glow('#9fdcff', 0.35), DROPS)
  const cloud = new THREE.SphereGeometry(1, 14, 10), smoke = new THREE.InstancedMesh(cloud, new THREE.MeshStandardMaterial({ color: '#4b4750', roughness: 1, transparent: true, opacity: 0.55, depthWrite: false }), CLOUDS)
  drops.frustumCulled = smoke.frustumCulled = false
  const broken = ['#f2efe6', '#19b5b0'].map((color, i) => ({ model: cars.createModel(color, 'stock-car', i + 8), car: cars.create(0, 0, 0, 'stock-car') }))
  // White, with orange lights on the roof
  const paceCar = { model: cars.createModel('#fbf7ee', 'stock-car', 7), car: cars.create(0, 0, 0, 'stock-car') }, lamps = [-0.5, 0.5].map(x => style.block([0.75, 0.2, 0.32], [x, 2.02, -0.55], style.glow('#ff8a00', 1), 0.06))
  paceCar.model.root.add(...lamps, style.block([1.9, 0.08, 0.4], [0, 1.9, -0.55], style.paint(style.COLORS.dark, 0.6), 0.03))
  const scene = new THREE.Group(), root = style.group(scene, paceCar.model.root)
  scene.add(fuel, water, ...cones, barrels, drops, smoke, ...broken.map(({ model }) => model.root))
  scene.visible = paceCar.model.root.visible = false
  const matrix = new THREE.Matrix4(), still = new THREE.Quaternion(), at = new THREE.Vector3(), size = new THREE.Vector3()
  let shown = ''

  function build(now: Emergency) {
    const { kind, along, length, left, right } = now
    fuel.visible = barrels.visible = kind === 'fuel'; water.visible = drops.visible = kind === 'water'; smoke.visible = kind === 'accident'
    if (kind !== 'accident') {
      const puddles = kind === 'fuel' ? fuel : water
      for (let i = 0; i < SPOTS; i++) {
        const wide = 1.3 + math.scatter(i, 3) * 2.4, { x, z } = map.placeAt(track, along + 2 + math.scatter(i, 1) * (length - 4), math.mix(left + wide * 0.7, right - wide * 0.7, math.scatter(i, 2)))
        puddles.setMatrixAt(i, matrix.compose(at.set(x, 0.05 + i * 0.0006, z), still, size.set(wide, 1, wide * (0.7 + math.scatter(i, 4) * 0.5))))
      }
      puddles.instanceMatrix.needsUpdate = true
    }
    // A row of cones leads to the free side
    const side = left + right > 2 ? -1 : 1, from = side > 0 ? left : right, to = side > 0 ? right : left
    cones.forEach((cone, i) => { const place = map.placeAt(track, along - 34 + i * 4.5, kind === 'water' ? (i % 2 ? 1 : -1) * (track.halfWidth + 0.8) : math.mix(from, to, i / (CONES - 1))); cone.position.set(place.x, 0, place.z); cone.rotation.y = place.heading })
    const beside = map.placeAt(track, along + length / 3, (left + right < 0 ? -1 : 1) * (track.halfWidth + 2))
    barrels.position.set(beside.x, 0, beside.z)
    wrecks(now, track).forEach((place, i) => { Object.assign(broken[i].car, place, { damage: 0.95 }); broken[i].model.root.position.set(place.x, 0, place.z); broken[i].model.root.rotation.y = place.heading })
    for (const { model } of broken) model.root.visible = kind === 'accident'
  }

  // rest: seconds since the last whole step of the game
  function lead(state: NonNullable<Emergencies['paceCar']>, look: { night: number, seconds: number, dt: number }, rest: number) {
    const { model, car } = paceCar, along = state.along + state.speed * rest, place = map.placeAt(track, along, state.offset)
    Object.assign(car, place, { speed: state.speed, wheelTurn: along / 0.45, push: 0 })
    model.root.position.set(place.x, 0, place.z); model.root.rotation.y = place.heading
    model.animate(car, { changing: false, braking: false, ...look })
    lamps.forEach((lamp, i) => { (lamp.material as THREE.MeshStandardMaterial).emissiveIntensity = Math.sin(look.seconds * 14 + i * Math.PI) > 0 ? 4 : 0.2 })
  }

  function update({ now, paceCar: leading }: Emergencies, look: { night: number, seconds: number, dt: number }, rest = 0) {
    root.visible = true; scene.visible = !!now
    paceCar.model.root.visible = !!leading && (leading.green ?? 0) < 3.5
    if (leading) lead(leading, look, rest)
    if (!now) { shown = ''; return }
    const name = now.kind + now.along
    if (name !== shown) { shown = name; build(now) }
    const { seconds } = look
    if (now.kind === 'water') {
      const { x, z } = map.placeAt(track, now.along + now.length / 2, track.halfWidth + 2)
      for (let i = 0; i < DROPS; i++) {
        const time = (seconds * 0.8 + i / DROPS) % 1, far = time * (1 + math.scatter(i, 5) * 2.5), way = math.scatter(i, 6) * Math.PI * 2
        drops.setMatrixAt(i, matrix.compose(at.set(x + Math.cos(way) * far, 20 * time * (1 - time), z + Math.sin(way) * far), still, size.setScalar(1.3 - time * 0.6)))
      }
      drops.instanceMatrix.needsUpdate = true
    }
    if (now.kind === 'accident') {
      for (let i = 0; i < CLOUDS; i++) {
        const { car } = broken[i % 2], time = (seconds * 0.35 + i / CLOUDS) % 1
        smoke.setMatrixAt(i, matrix.compose(at.set(car.x + Math.sin(car.heading) * 1.6 + time * 2 + Math.sin(i * 3) * 0.3, 1 + time * 7, car.z + Math.cos(car.heading) * 1.6), still, size.setScalar((0.35 + time * 1.5) * Math.min(1, (1 - time) * 3))))
      }
      smoke.instanceMatrix.needsUpdate = true
      for (const { model, car } of broken) model.animate(car, { changing: false, braking: false, ...look })
    }
  }
  return { root, update }
}
