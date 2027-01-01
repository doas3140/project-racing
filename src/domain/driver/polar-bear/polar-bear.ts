import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { COLORS, group, paint } from '../../design/art-style/cartoon-kart/api.ts'
import type { Body } from '../model.ts'

type Point = [number, number, number]
const sides = [-1, 1]
const fur = paint(COLORS.white, 0.88)
const cream = paint('#f4e7d2', 0.83)
const pawFur = paint('#e6edf6', 0.91)

function part(material: THREE.Material, ...pieces: THREE.BufferGeometry[]) {
  const mesh = new THREE.Mesh(pieces.length === 1 ? pieces[0] : mergeGeometries(pieces), material)
  mesh.castShadow = mesh.receiveShadow = true
  return mesh
}

function oval(at: Point, size: Point, segments = 16, tilt = 0, yaw = 0) {
  return new THREE.SphereGeometry(1, segments, segments / 2 + 2)
    .scale(...size).rotateZ(tilt).rotateY(yaw).translate(...at)
}

function profile(rows: [number, number][], segments = 24) {
  return new THREE.LatheGeometry(rows.map(([y, radius]) => new THREE.Vector2(radius, y)), segments)
}

function body() {
  const coat = profile([
    [0, 0], [0, 0.21], [0.018, 0.3], [0.055, 0.372], [0.12, 0.421],
    [0.2, 0.45], [0.29, 0.457], [0.38, 0.45], [0.47, 0.426], [0.55, 0.392],
    [0.63, 0.346], [0.69, 0.296], [0.74, 0.242], [0.78, 0.208], [0.828, 0.195],
    [0.852, 0.135], [0.862, 0.07], [0.865, 0],
  ], 32).scale(1, 1, 0.87).translate(0, 0, 0.016)
  // The seat back covers the rump, so the pom peeks out around its left edge.
  const tail = oval([-0.437, 0.417, -0.236], [0.139, 0.14, 0.134], 20)
  const belly = oval([0, 0.386, 0.305], [0.27, 0.266, 0.163], 28)
  return group(part(fur, coat, tail), part(cream, belly))
}

function ear(side: number) {
  const place = (g: THREE.BufferGeometry) => g.rotateX(Math.PI / 2).rotateY(side * 0.36)
    .translate(side * 0.354, 0.375, -0.04)
  const rim = profile([
    [-0.119, 0], [-0.115, 0.04], [-0.102, 0.082], [-0.08, 0.116],
    [-0.05, 0.141], [-0.014, 0.156], [0.02, 0.157], [0.054, 0.149],
    [0.08, 0.132], [0.093, 0.111], [0.092, 0.094], [0.082, 0.083], [0.064, 0.077],
  ])
  const inner = profile([[0.068, 0.081], [0.062, 0.069], [0.056, 0.053], [0.052, 0.03], [0.051, 0]])
  return { rim: place(rim), inner: place(inner) }
}

function tuft(x: number, y: number, size: number) {
  return profile([[-0.078, 0], [-0.053, 0.064], [-0.02, 0.081], [0.017, 0.08],
    [0.056, 0.064], [0.09, 0.044], [0.126, 0.024], [0.139, 0.015], [0.145, 0]], 16)
    .scale(size, size, size * 0.84).rotateZ(-0.85).rotateX(-0.4).translate(x, y, -0.028)
}

function eyes() {
  const eye = profile([[-0.066, 0], [-0.062, 0.021], [-0.051, 0.038], [-0.034, 0.051],
    [-0.013, 0.058], [0.01, 0.059], [0.031, 0.055], [0.045, 0.046],
    [0.053, 0.027], [0.055, 0]], 20).scale(1, 1, 0.69)
  const gleam = oval([0.015, 0.022, 0.035], [0.017, 0.018, 0.009], 12)
  const pair = new THREE.InstancedMesh(eye, paint('#17182b', 0.18), 2)
  const highlights = new THREE.InstancedMesh(gleam, paint('#ffffff', 0.38), 2)
  sides.forEach((side, i) => {
    const pose = new THREE.Matrix4().makeRotationY(side * 0.36).setPosition(side * 0.2, 0.063, 0.408)
    pair.setMatrixAt(i, pose)
    highlights.setMatrixAt(i, pose)
  })
  pair.castShadow = pair.receiveShadow = true
  return [pair, highlights]
}

function smile() {
  const line = new THREE.CatmullRomCurve3([
    [-0.106, -0.1, 0.56], [-0.103, -0.11, 0.574], [-0.076, -0.128, 0.576],
    [-0.04, -0.133, 0.579], [0, -0.119, 0.588], [0.04, -0.133, 0.579],
    [0.076, -0.128, 0.576], [0.103, -0.11, 0.574], [0.106, -0.1, 0.56],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z)))
  return new THREE.TubeGeometry(line, 24, 0.009, 8)
}

function face() {
  // The rounded underside rolls inside the scarf as the head tilts.
  const skull = profile([
    [-0.385, 0], [-0.377, 0.076], [-0.356, 0.145], [-0.32, 0.208],
    [-0.283, 0.271], [-0.25, 0.335], [-0.215, 0.394], [-0.172, 0.446],
    [-0.12, 0.482], [-0.06, 0.505], [0, 0.51], [0.06, 0.503], [0.125, 0.484],
    [0.19, 0.457], [0.25, 0.419], [0.31, 0.367], [0.363, 0.3], [0.406, 0.215],
    [0.432, 0.121], [0.441, 0.056], [0.443, 0],
  ], 36).scale(1, 1, 0.89)
  const ears = sides.map(ear)
  const muzzle = oval([0, -0.076, 0.423], [0.227, 0.148, 0.172], 28)
  const nose = profile([[-0.069, 0], [-0.064, 0.032], [-0.045, 0.066], [-0.02, 0.092],
    [0.005, 0.102], [0.028, 0.097], [0.045, 0.079], [0.057, 0.05], [0.061, 0]], 20)
    .scale(1, 1, 0.7).translate(0, -0.019, 0.581)
  const brows = sides.map(s => oval([s * 0.2, 0.162 + s * 0.009, 0.379 - s * 0.004],
    [0.051, 0.015, 0.016], 14, -s * 0.06, s * 0.4))
  const head = group(
    part(fur, skull, ...ears.map(e => e.rim), tuft(-0.069, 0.422, 1.12), tuft(0.05, 0.411, 0.83)),
    part(paint(COLORS.pink, 0.88), ...ears.map(e => e.inner)),
    part(cream, muzzle), part(paint('#212134', 0.27), nose), ...eyes(),
    part(paint('#483541', 0.69), ...brows, smile()),
  )
  head.position.y = 1.25
  return head
}

// Cross sections turn inward from the shoulder to the wheel.
function sleeve() {
  const rings = [
    // x, y, z, radius, turn
    [0.35, 0.493, -0.072, 0, 0], [0.35, 0.493, -0.054, 0.082, 0],
    [0.355, 0.491, -0.015, 0.126, 0], [0.362, 0.49, 0.045, 0.154, 0],
    [0.376, 0.486, 0.115, 0.167, 0], [0.391, 0.48, 0.19, 0.173, 0],
    [0.409, 0.466, 0.268, 0.17, 0], [0.415, 0.437, 0.337, 0.161, 0.12],
    [0.409, 0.421, 0.4, 0.151, 0.32], [0.39, 0.417, 0.459, 0.14, 0.55],
    [0.353, 0.425, 0.514, 0.131, 0.75], [0.303, 0.438, 0.559, 0.124, 0.86],
    [0.253, 0.449, 0.6, 0.109, 0.89], [0.219, 0.454, 0.627, 0.07, 0.89],
    [0.201, 0.456, 0.644, 0, 0.89],
  ]
  const geometry = profile(rings.map(([, , z, r]) => [z, r]), 20).rotateX(Math.PI / 2)
  const p = geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    const [x, y, z, , turn] = rings[i % rings.length]
    const dx = p.getX(i)
    p.setXYZ(i, x + dx * Math.cos(turn), y + p.getY(i), z + dx * Math.sin(turn))
  }
  const smooth = mergeVertices(geometry.deleteAttribute('normal').deleteAttribute('uv'))
  smooth.computeVertexNormals()
  return smooth
}

function arms() {
  const shoulder = new THREE.Vector3(0.373, 0.512, 0.113)
  const palm = oval([0.232, 0.438, 0.666], [0.123, 0.115, 0.129], 20)
  const thumb = oval([0.129, 0.444, 0.682], [0.065, 0.068, 0.079], 14)
  const fingers = [-1, 0, 1].map(i => oval([0.171 - i * 0.019, 0.445 + i * 0.052, 0.774 + i * 0.031],
    [0.084, 0.049, 0.062], 14, 0, 0.23))
  const bent = group(part(fur, sleeve()), part(pawFur, palm, thumb, ...fingers))
  bent.children.forEach(child => child.position.copy(shoulder).negate())
  // Angle each shoulder's local X axis so steering carries the paw along the rim.
  return sides.map(side => {
    const limb = bent.clone()
    limb.scale.x = side
    limb.rotation.y = -side * 0.86
    const arm = group(limb)
    arm.position.copy(shoulder)
    arm.position.x *= side
    arm.rotation.set(0, -limb.rotation.y, 0, 'YXZ')
    return arm
  })
}

/** Looks along +z and sits with its bottom at y 0. */
export function create(): Body {
  return { torso: body(), head: face(), arms: arms() }
}
