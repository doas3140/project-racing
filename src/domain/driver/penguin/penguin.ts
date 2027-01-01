import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import * as style from '../../design/art-style/cartoon-kart/api.ts'
import type { Body } from '../model.ts'

const { COLORS, group, paint } = style
const navy = paint(COLORS.navy, 0.62), cream = paint('#fff7e6', 0.82)
const orange = paint(COLORS.orange, 0.38)
type Shape = (x: number, y: number, z: number) => [number, number, number]

function part(material: THREE.Material, ...pieces: THREE.BufferGeometry[]) {
  const mesh = new THREE.Mesh(pieces.length === 1 ? pieces[0] : mergeGeometries(pieces), material)
  mesh.castShadow = mesh.receiveShadow = true
  return mesh
}

function pair(material: THREE.Material, geometry: THREE.BufferGeometry, pose: (side: number) => THREE.Matrix4) {
  const mesh = new THREE.InstancedMesh(geometry, material, 2)
  mesh.setMatrixAt(0, pose(-1))
  mesh.setMatrixAt(1, pose(1))
  mesh.castShadow = mesh.receiveShadow = true
  return mesh
}

function sculpt(sides: number, rings: number, shape: Shape) {
  const ball = new THREE.SphereGeometry(1, sides, rings)
  const p = ball.attributes.position
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...shape(p.getX(i), p.getY(i), p.getZ(i)))
  const smooth = mergeVertices(ball.deleteAttribute('uv').deleteAttribute('normal'))
  smooth.computeVertexNormals()
  return smooth
}

// Two caps meet along a shaped seam. Both use the same pear profile and its surface normal.
function coat(region: 'crown' | 'mask' | 'back' | 'belly') {
  const face = region === 'crown' || region === 'mask'
  const front = region === 'mask' || region === 'belly'
  const rings = { crown: 15, mask: 9, back: 12, belly: 6 }[region]
  const cap = new THREE.SphereGeometry(1, face ? 64 : 40, rings, 0, Math.PI * 2, front ? 0 : Math.PI / 2, Math.PI / 2)
  const { position, normal, uv } = cap.attributes
  const taper = face ? 0.07 : 0.21
  for (let i = 0; i < position.count; i++) {
    const a = uv.getX(i) * Math.PI * 2
    const up = -Math.sin(a)
    const edge = face ? 1.04 - 0.12 * up - 0.54 * Math.exp(14 * (up - 1)) : Math.PI * (0.3 - 0.1 * up)
    const angle = THREE.MathUtils.lerp(front ? 0 : edge, front ? edge : Math.PI, 1 - uv.getY(i))
    const y = up * Math.sin(angle), x = -Math.cos(a) * Math.sin(angle), z = Math.cos(angle)
    position.setXYZ(i, x * (1 - taper * y), y, z * (1 - taper * y))
    normal.setXYZ(i, x, y + taper * (1 - 2 * y * y), z)
  }
  cap.deleteAttribute('uv')
  return face ? cap.scale(0.46, 0.39, 0.44) : cap.scale(0.393, 0.457, 0.37).translate(0, 0.457, 0)
}

function feather(lean: number, height: number, sweep: number) {
  return sculpt(16, 14, (x, y, z) => {
    const t = (y + 1) / 2
    return [
      0.048 * x + lean * (0.19 + 0.81 * t * t),
      0.33 + height * t + (0.038 * z - 0.03 * Math.sign(lean) * x) * t,
      0.045 * z + 0.04 - sweep * t * t,
    ]
  })
}

function brow(side: number) {
  return sculpt(12, 10, (x, y, z) => {
    const u = 0.16 + 0.057 * y
    const v = 0.172 + side * 0.012 + 0.014 * y - 0.016 * y * y
    const r = 1 - 0.07 * v / 0.39
    const depth = 0.44 * Math.sqrt(r * r * (1 - (v / 0.39) ** 2) - (u / 0.46) ** 2)
    return [side * u, v - side * 0.017 * x, depth + 0.015 * z]
  })
}

function bill(upper: boolean) {
  const height = upper ? 0.07 : 0.049
  return sculpt(28, 16, (x, y, z) => {
    const smile = 0.026 * x * x - 0.012 * z
    const thickness = (y > 0) === upper ? height : 0.014
    return [
      x * (upper ? 0.143 : 0.128) * (1 - 0.22 * z),
      (upper ? -0.113 : -0.124) + smile + y * thickness,
      0.478 + z * (upper ? 0.145 : 0.124),
    ]
  })
}

function makeHead() {
  const eye = new THREE.SphereGeometry(1, 24, 16).scale(0.081, 0.098, 0.047)
  const glints = mergeGeometries([
    new THREE.SphereGeometry(0.024, 12, 8).translate(0.023, 0.038, 0.037),
    new THREE.SphereGeometry(0.01, 10, 6).translate(-0.027, -0.022, 0.041),
  ])
  const pose = (side: number) => new THREE.Matrix4().makeRotationY(side * 0.35).setPosition(side * 0.173, 0.037, 0.396)
  const head = group(
    part(navy, coat('crown'), brow(-1), brow(1)),
    part(cream, coat('mask')),
    part(paint('#29375a', 0.57), feather(-0.157, 0.202, 0.209), feather(0.068, 0.252, 0.16)),
    pair(paint('#101429', 0.16), eye, pose),
    pair(paint(COLORS.white, 0.35), glints, pose),
    part(orange, bill(true)), part(paint('#eb6017', 0.46), bill(false)),
  )
  head.position.y = 1.277
  return head
}

function makeTorso() {
  const tail = sculpt(16, 12, (x, y, z) => [
    0.119 * x * (1 + 0.38 * z) - 0.06, 0.59 + 0.066 * y - 0.098 * z, -0.318 + 0.105 * z,
  ])
  const foot = sculpt(24, 12, (x, y, z) => [0.122 * x * (1 + 0.32 * z), 0.069 * y + 0.033 * z, 0.178 * z])
  return group(
    part(navy, coat('back'), tail), part(cream, coat('belly')),
    pair(orange, foot, side => new THREE.Matrix4().makeRotationY(side * 0.22).setPosition(side * 0.16, 0.124, 0.379)),
  )
}

/** Looks along +z and sits with its bottom at y 0. */
export function create(): Body {
  const wing = sculpt(20, 20, (x, y, z) => {
    const t = (y + 1) / 2
    return [
      0.12 * x + 0.31 * t * (1 - t) - 0.212 * t * t - 0.02,
      -(0.139 + 0.031 * t ** 4) * z - 0.052 - 0.143 * t,
      0.812 * t - 0.34,
    ]
  })
  const arms = [-1, 1].map(side => {
    const arm = group(part(paint('#253253', 0.56), wing))
    arm.scale.x = side
    arm.position.set(side * 0.345, 0.605, 0.29)
    return arm
  })
  return { torso: makeTorso(), head: makeHead(), arms }
}
