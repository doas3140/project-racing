import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import * as style from '../../../design/art-style/cartoon-kart/api.ts'
import { LONGER, type Car } from '../../../driving-physics/car/api.ts'
import { WRECK_SECONDS } from '../../../driving-physics/car/damage/api.ts'
import { clamp } from '../../../math/api.ts'
import { WHEELS } from '../../car/api.ts'

export const COLORS: string[] = [
  '#ffcf15', '#159553', '#ff7917', '#9342d9', '#fffaf0',
  '#10dce1', '#f34ca1', '#b4ee21', '#464155', '#c18b60',
]

function block(w: number, h: number, d: number, x: number, y: number, z: number, radius = 0.06) {
  return new RoundedBoxGeometry(w, h, d, 1, radius).translate(x, y, z)
}

function body() {
  const nose = new RoundedBoxGeometry(1.16, 0.47, 1.56, 1, 0.145)
  const p = nose.attributes.position
  for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - (p.getZ(i) + 0.78) * 0.29))
  nose.computeVertexNormals()
  return mergeGeometries([
    block(1.32, 0.48, 2.2, 0, 0.46, -0.5, 0.12),
    block(2.05, 0.48, 1.03, 0, 0.52, 0.02, 0.14),
    nose.rotateX(0.205).translate(0, 0.605, 0.93),
    block(1.72, 0.16, 0.38, 0, 0.31, 1.667),
    block(1.82, 0.27, 0.46, 0, 1.29, -1.354),
    ...[-0.895, 0.895].map(x => block(0.12, 0.38, 0.55, x, 1.3, -1.362)),
  ]).scale(1, 1, LONGER)
}

/** Fixed colors share one material. */
function tint(shape: THREE.BufferGeometry, color: string) {
  const rgb = new THREE.Color(color), count = shape.attributes.position.count
  const colors = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
  for (let i = 0; i < count; i++) colors.setXYZ(i, rgb.r, rgb.g, rgb.b)
  return shape.setAttribute('color', colors)
}

function trim() {
  const { dark, cream, navy } = style.COLORS
  return mergeGeometries([
    tint(block(1.1, 0.16, 1.18, 0, 0.74, -0.47), dark),
    tint(new THREE.SphereGeometry(0.44, 16, 10).toNonIndexed().translate(0, 1.15, -0.51), cream),
    tint(new THREE.SphereGeometry(1, 16, 8).toNonIndexed().scale(0.42, 0.18, 0.29).translate(0, 1.17, -0.29), navy),
    tint(block(1.87, 0.1, 0.12, 0, 0.4, WHEELS[0][1]), dark),
    ...[-0.49, 0.49].map(x => tint(block(0.11, 0.6, 0.21, x, 0.92, -1.31 * LONGER), dark)),
    tint(block(1.34, 0.21, 0.24 * LONGER, 0, 0.39, -1.592 * LONGER), dark),
    tint(block(0.54, 0.39, 0.06, 0, 1.29, -1.59 * LONGER, 0.025), cream),
  ])
}

function wheel() {
  const disc = (r: number, w: number) => new THREE.CylinderGeometry(r, r, w, 16).rotateZ(Math.PI / 2)
  return mergeGeometries([
    tint(disc(1, 1), style.COLORS.rubber),
    tint(disc(0.55, 1.01), '#52515d'),
    tint(new THREE.BoxGeometry(1.02, 0.95, 0.16), style.COLORS.metal),
  ])
}

/** Seven bars per digit. Seen from behind, positive x is left. */
function number(value: number) {
  const digits = ['012456', '25', '02346', '02356', '1235', '01356', '013456', '025', '0123456', '012356']
  const bars: THREE.Matrix4[] = [], text = String(value)
  for (let i = 0; i < text.length; i++) {
    const center = ((text.length - 1) / 2 - i) * 0.22
    for (const bar of digits[Number(text[i])]) {
      const n = Number(bar), flat = n % 3 === 0
      const x = center + (flat ? 0 : n % 3 === 1 ? 0.074 : -0.074)
      const y = 1.29 + (flat ? 1 - n / 3 : n < 3 ? 0.5 : -0.5) * 0.136
      bars.push(new THREE.Matrix4().makeScale(flat ? 0.18 : 0.043, flat ? 0.043 : 0.14, 1).setPosition(x, y, -1.59 * LONGER - 0.032))
    }
  }
  return bars
}

export function createField() {
  const root = new THREE.Group(), paint = COLORS.map(color => new THREE.Color(color))
  const numbers = COLORS.map((_, i) => number(i + 3))
  function batch(shape: THREE.BufferGeometry, material: THREE.Material, count = COLORS.length, colored = true) {
    const mesh = new THREE.InstancedMesh(shape, material, count)
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    if (colored) {
      mesh.setColorAt(0, new THREE.Color())
      mesh.instanceColor!.setUsage(THREE.DynamicDrawUsage)
    }
    // The cars can be anywhere on the track, even after the first draw.
    mesh.frustumCulled = false
    mesh.count = 0
    root.add(mesh)
    return mesh
  }
  const fixed = new THREE.MeshStandardMaterial({ vertexColors: true })
  const bodies = batch(body(), style.paint('#ffffff', 0.28)), details = batch(trim(), fixed)
  bodies.castShadow = bodies.receiveShadow = true
  const wheels = batch(wheel(), fixed, COLORS.length * WHEELS.length)
  const bars = batch(new THREE.PlaneGeometry().rotateY(Math.PI), style.paint(style.COLORS.black), numbers.flat().length, false)
  const pair = mergeGeometries([-0.5, 0.5].map(x => new THREE.SphereGeometry(0.14, 10, 6).scale(1, 1, 0.64).translate(x, 0, 0)))
  const lights = batch(pair, new THREE.MeshBasicMaterial({ toneMapped: false }), 2 * COLORS.length)
  const front = new THREE.Matrix4().makeTranslation(0, 0.46, 1.74 * LONGER)
  const rear = new THREE.Matrix4().makeTranslation(0, 0.58, -1.63 * LONGER)
  const white = new THREE.Color(), soot = new THREE.Color('#1d1a1c')
  const head = new THREE.Color(), tail = new THREE.Color(), brake = new THREE.Color(5, 0.12, 0.05)
  const pose = new THREE.Object3D(), hub = new THREE.Object3D()
  const shell = new THREE.Matrix4(), part = new THREE.Matrix4()

  function finish(mesh: THREE.InstancedMesh, count: number) {
    mesh.count = count
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }

  function update(cars: readonly Car[], rest: number, now: { night: number, seconds: number, dt: number }) {
    head.setHex(0xfff0c0).multiplyScalar(0.55 + now.night * 5)
    tail.setHex(0xff2a1a).multiplyScalar(0.19 + now.night * 0.34)
    let strokes = 0
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i], wreck = car.wrecked > 0
      const blown = wreck ? clamp((WRECK_SECONDS - car.wrecked) / 1.1) : 0
      pose.position.set(car.x + car.vx * rest, car.y + Math.sin(Math.PI * blown) * 4, car.z + car.vz * rest)
      pose.rotation.set(-car.pitch, car.heading + car.turn * rest, blown * Math.PI * 2 - car.roll, 'YXZ')
      pose.updateMatrix()
      // Only the body leans. The wheels stay on the road.
      shell.makeRotationZ(clamp(car.turn * car.speed * 0.0034, -0.075, 0.075)).premultiply(pose.matrix)
      bodies.setMatrixAt(i, shell)
      bodies.setColorAt(i, wreck ? soot : paint[i])
      details.setMatrixAt(i, shell)
      details.setColorAt(i, wreck ? soot : white)
      for (let j = 0; j < WHEELS.length; j++) {
        const wheel = WHEELS[j], radius = wheel[2], index = i * WHEELS.length + j
        hub.position.set(wheel[0], radius, wheel[1])
        hub.rotation.set(car.wheelTurn * 0.47 / radius, j < 2 ? -car.steer * 0.42 : 0, 0, 'YXZ')
        hub.scale.set(wheel[3], radius, radius)
        hub.updateMatrix()
        wheels.setMatrixAt(index, part.multiplyMatrices(pose.matrix, hub.matrix))
        wheels.setColorAt(index, wreck ? soot : white)
      }
      lights.setMatrixAt(i * 2, part.multiplyMatrices(shell, front))
      lights.setMatrixAt(i * 2 + 1, part.multiplyMatrices(shell, rear))
      lights.setColorAt(i * 2, wreck ? soot : head)
      lights.setColorAt(i * 2 + 1, wreck ? soot : car.push < -3 ? brake : tail)
      if (!wreck) for (let j = 0; j < numbers[i].length; j++) {
        bars.setMatrixAt(strokes++, part.multiplyMatrices(shell, numbers[i][j]))
      }
    }
    finish(bodies, cars.length)
    finish(details, cars.length)
    finish(wheels, cars.length * WHEELS.length)
    finish(lights, cars.length * 2)
    finish(bars, strokes)
  }
  return { root, update }
}
