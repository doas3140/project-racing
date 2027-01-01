import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { COLORS, paint, glow } from '../../design/art-style/cartoon-kart/api.ts'
import * as math from '../../math/api.ts'
import { LONGER, SPIN_SECONDS, type Car } from './car.ts'
import * as damages from './damage/api.ts'
import { KINDS } from '../../games/api.ts'
import type { CarKind, Wheels } from './kinds/api.ts'
import { controls } from './steering-wheel.ts'
import * as tires from './tires/api.ts'

/** Wishbones pivot between the sprung body and the fixed wheel centers. */
function suspension(WHEELS: Wheels) {
  const arms = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 10), paint(COLORS.metal, 0.34, 0.54), 12)
  arms.castShadow = arms.receiveShadow = true
  const joint = new THREE.Vector3(), link = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0)
  function pose(body: THREE.Group) {
    body.updateMatrix()
    WHEELS.forEach(([x, z, radius], i) => {
      for (let j = 0; j < 3; j++) {
        const height = j === 2 ? 0.09 : -0.07
        joint.set(Math.sign(x) * (z > 0 ? 0.24 : 0.57), radius + height, z / LONGER + (j === 2 ? 0 : j ? 0.23 : -0.23)).applyMatrix4(body.matrix)
        link.position.set(x * 0.85, radius + height * 0.5, z)
        joint.sub(link.position)
        link.position.addScaledVector(joint, 0.5)
        link.scale.set(0.034, joint.length(), 0.034)
        link.quaternion.setFromUnitVectors(up, joint.normalize())
        link.updateMatrix()
        arms.setMatrixAt(i * 3 + j, link.matrix)
      }
    })
    arms.instanceMatrix.needsUpdate = true
  }
  return { arms, pose }
}

export type PartName = 'body' | 'nose' | 'engine' | 'rearWing' | 'bumper'

/** number: from 1 to 9, painted on cars that have room for it. */
export function createModel(color: string, kind: CarKind = 'formula', number = 1) {
  const body = new THREE.Group(), slots = new Map<PartName, THREE.Object3D>(), root = new THREE.Group().add(body)
  function fit(name: PartName, part: THREE.Object3D) {
    const old = slots.get(name)
    if (old) body.remove(old)
    slots.set(name, part)
    body.add(part)
  }
  const brakeLight = glow('#ff2a1a', 0.6), headLight = glow('#fff0c0', 0.4)
  const fogLamps = new THREE.Mesh(mergeGeometries([-0.36, 0.36].map(x => new THREE.SphereGeometry(0.15, 16, 12).scale(1, 1, 0.6).translate(x, 0.5, 1.82))), glow('#ffd21f', 5))
  body.add(fogLamps)
  const { COCKPIT, WHEELS, LIFT, createParts } = KINDS[kind]
  root.rotation.order = 'YXZ'                                                // First where it goes, then how the ground leans
  for (const [name, part] of Object.entries(createParts(color, brakeLight, headLight, number))) fit(name as PartName, part)
  const { steering, column } = controls(), { arms, pose } = suspension(WHEELS)
  root.add(arms)
  body.scale.z = LONGER
  pose(body)
  const seat = new THREE.Group()
  seat.position.set(0, 0.74, -0.38)
  // The driver and the steering wheel keep their own size
  const cockpit = new THREE.Group().add(steering, column, seat)
  cockpit.scale.set(COCKPIT.size, COCKPIT.size, COCKPIT.size / LONGER); cockpit.position.set(0, -COCKPIT.down, -COCKPIT.back)
  body.add(cockpit)

  const hubs = WHEELS.map(([x, z, radius]) => {
    const hub = new THREE.Group()
    hub.position.set(x, radius, z)
    root.add(hub)
    return hub
  })
  const sets = new Map<tires.Tire, THREE.Group[]>()
  let fitted: tires.Tire | null = null, pop = 1
  function fitTires(tire: tires.Tire) {
    if (tire === fitted) return
    if (fitted) pop = 0
    fitted = tire
    if (!sets.has(tire)) sets.set(tire, WHEELS.map(([, , r, w]) => tires.createWheel(tire, r, w)))
    sets.get(tire)!.forEach((wheel, i) => hubs[i].clear().add(wheel))
  }
  // After an explosion everything is black, until the car is new again
  const soot = paint('#1d1a1c', 0.95, 0), clean = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>()
  function blacken(black: boolean) {
    if (black === clean.size > 0) return
    if (black) root.traverse(part => { if (part instanceof THREE.Mesh) { clean.set(part, part.material); part.material = soot } })
    else { for (const [part, material] of clean) part.material = material; clean.clear() }
  }
  // Parts hang crooked, and then they are gone
  function wear(damage: number) {
    const bumper = slots.get('bumper')!, wing = slots.get('rearWing')!, nose = slots.get('nose')!
    bumper.visible = damage < 0.4; wing.visible = damage < 0.7
    bumper.rotation.z = damage * 0.3; wing.rotation.z = damage * -0.22; nose.rotation.y = damage * 0.1
  }
  let lean = 0, dive = 0, bounce = 0
  /** Only changes how the car looks, never how it drives. */
  function animate(car: Car, { changing, braking, night, seconds, dt }: { changing: boolean, braking: boolean, night: number, seconds: number, dt: number }) {
    fitTires(car.tire)
    wear(car.damage)
    blacken(car.wrecked > 0)
    fogLamps.visible = car.fogLights
    lean = math.ease(lean, math.clamp(car.turn * car.speed * 0.0034, -0.075, 0.075), 8, dt)
    dive = math.ease(dive, math.clamp(-car.push * 0.002, -0.033, 0.05), 8, dt)
    bounce = math.ease(bounce, Math.min(car.bump, 12) * 0.009, 20, dt)
    const shake = (car.onGrass ? 0.035 : 0.008) * math.clamp(Math.abs(car.speed) / 20)
    pop = Math.min(1, pop + dt * 2.6)
    const air = Math.sin(Math.PI * math.clamp((SPIN_SECONDS - car.spinning) / 0.6)) * (car.spinning > 0 ? 1 : 0)     // A hard hit throws the car up
    const blown = car.wrecked > 0 ? math.clamp((damages.WRECK_SECONDS - car.wrecked) / 1.1) : 0                     // The explosion turns it over once in the air
    root.position.y = car.y + air * 0.9 + Math.sin(Math.PI * blown) * 4
    root.rotation.z = blown * Math.PI * 2 - car.roll
    root.rotation.x = -car.pitch
    body.rotation.set(dive, 0, lean + air * car.spin * 0.22)
    const spring = Math.sin(pop * Math.PI)
    body.position.y = LIFT + Math.sin(seconds * 47) * shake + bounce + (changing ? 0.32 + Math.sin(seconds * 40) * 0.03 : 0) + spring * 0.16
    body.scale.set(1 + bounce * 0.25, 1 - bounce, (1 + bounce * 0.25) * LONGER)
    pose(body)
    hubs.forEach((hub, i) => {
      const away = changing ? Math.abs(Math.sin(seconds * 9 + i)) * 0.5 : 0
      hub.position.x = WHEELS[i][0] + Math.sign(WHEELS[i][0]) * away
      const height = 1 + spring * 0.12
      hub.position.y = WHEELS[i][2] * height + (changing ? 0.25 : 0)
      hub.rotation.set(0, i < 2 ? -car.steer * 0.42 : 0, 0)
      if (hub.children[0]) hub.children[0].rotation.x = car.wheelTurn * 0.47 / WHEELS[i][2]
      hub.scale.set(1 + spring * 0.08, height, 1 + spring * 0.025)
    })
    steering.rotation.z = -car.steer * 1.2
    brakeLight.emissiveIntensity = braking ? 5 : 0.5 + night
    headLight.emissiveIntensity = 0.4 + night * 5
  }
  return { root, seat, fit, animate }
}
export type Model = ReturnType<typeof createModel>

