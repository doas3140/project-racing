import * as THREE from 'three'
import * as map from '../../map/api.ts'
import { height } from './playroom.ts'

const red = '#ff504b', gold = '#ffca28', blue = '#3979ed', green = '#19bc94', purple = '#9b63da'
const cream = '#fff3ce', wood = '#efb875', navy = '#32305b', pink = '#ff8b99'
const paints = [red, gold, blue, green, purple, pink]
const shapes = {
  block: new THREE.BoxGeometry(),
  roll: new THREE.CylinderGeometry(1, 1, 1, 16),
  tip: new THREE.ConeGeometry(1, 1, 16),
  ball: new THREE.SphereGeometry(1, 20, 14),
}
type Shape = keyof typeof shapes
type Copy = { matrix: THREE.Matrix4, color: string }

export function toys(track: map.Track) {
  const root = new THREE.Group(), copies: Record<Shape, Copy[]> = { block: [], roll: [], tip: [], ball: [] }
  const part = new THREE.Object3D()
  function put(shape: Shape, color: string, x: number, y: number, z: number, w: number, h: number, d: number, yaw = 0, tilt = 0) {
    part.position.set(x, y, z)
    part.scale.set(w, h, d)
    part.rotation.set(tilt, yaw, 0, 'YXZ')
    part.updateMatrix()
    copies[shape].push({ matrix: part.matrix.clone(), color })
  }

  // A low fence of sharpened pencils, pointing the way.
  const count = Math.round(track.length / 11)
  for (const side of [-track.wall, track.wall]) for (let i = 0; i < count; i++) {
    const a = map.placeAt(track, track.length * i / count, side), b = map.placeAt(track, track.length * (i + 1) / count, side)
    const y = height(a.x, a.z), dy = height(b.x, b.z) - y, dx = b.x - a.x, dz = b.z - a.z
    const length = Math.hypot(dx, dy, dz), yaw = Math.atan2(dx, dz), tilt = Math.acos(dy / length)
    function section(shape: Shape, color: string, from: number, to: number, radius: number) {
      const t = (from + to) / 2
      put(shape, color, a.x + dx * t, y + dy * t + 0.53, a.z + dz * t, radius, length * (to - from), radius, yaw, tilt)
    }
    const color = paints[i % paints.length]
    section('roll', pink, 0, 0.09, 0.55)
    section('roll', cream, 0.09, 0.14, 0.57)
    section('roll', color, 0.14, 0.78, 0.55)
    section('tip', wood, 0.78, 1, 0.55)
    section('tip', color, 0.93, 1, 0.19)
  }

  // Keep the whole toy outside the fence, even on the inside of a bend.
  function toy(x: number, z: number, i: number) {
    if (map.distanceTo(track, x, z) < track.wall + 11) return
    const y = height(x, z), color = paints[i % paints.length]
    switch (i % 5) {
      case 0:
      case 1:
        for (let k = 0; k < 2 + i % 3; k++) {
          const base = y + k * 9 - 0.6
          put('block', paints[(i + k) % paints.length], x, base + 4.5, z, 11, 9, 11, k * 0.15)
          if (k === 1 + i % 3) {
            for (const a of [-2.7, 2.7]) for (const b of [-2.7, 2.7]) put('roll', cream, x + a, base + 9.5, z + b, 1.8, 1, 1.8)
          }
        }
        break
      case 2:
        for (let k = 0; k < 3; k++) {
          const cover = paints[(i + k) % paints.length], angle = 0.35 * Math.sin(i + k)
          const middle = y + 1 + k * 3.4
          put('block', cream, x, middle, z, 15, 2.6, 10, angle)
          for (const s of [-1, 1]) put('block', cover, x, middle + s * 1.5, z, 16, 0.4, 11, angle)
          put('block', cover, x - 5 * Math.sin(angle), middle, z - 5 * Math.cos(angle), 16, 2.6, 1, angle)
        }
        break
      case 3:
        put('ball', color, x, y + 6, z, 6, 6, 6)
        put('roll', cream, x, y + 6, z, 6.01, 1.6, 6.01, i, 0.5)
        put('roll', gold, x, y + 6, z, 6.04, 0.7, 6.04, i, 0.5)
        break
      case 4:
        put('roll', color, x, y + 9, z, 2.8, 20, 2.8)
        put('tip', color, x, y + 21.5, z, 2.55, 5, 2.55)
        put('roll', cream, x, y + 10, z, 2.82, 12, 2.82)
        for (const h of [5, 15]) put('roll', navy, x, y + h, z, 2.85, 0.45, 2.85)
        put('ball', color, x, y + 10, z, 2.89, 3.5, 2.89)
    }
  }
  for (let i = 0; i < 32; i++) {
    const along = track.length * i / 32, outside = map.placeAt(track, along, -33)
    toy(outside.x, outside.z, i)
    if (i % 2 === 0 && i > 3 && i < 29) {
      const inside = map.placeAt(track, along, 30)
      toy(inside.x, inside.z, i)
    }
  }
  for (const x of [-270, 270]) {
    put('block', '#b9defa', x, 35, 135, 2, 80, 450)
    put('block', cream, x, 4, 135, 4, 10, 450)
  }
  for (const z of [-90, 360]) {
    put('block', '#cce7fe', 0, 35, z, 540, 80, 2)
    put('block', cream, 0, 4, z, 540, 10, 4)
  }

  // The train runs alongside the grid.
  for (let i = 0; i < 5; i++) {
    const x = 50 - i * 22, z = 25
    put('block', navy, x, 3, z, 22, 2, 8)
    for (const s of [-1, 1]) for (const a of [-6, 6]) {
      put('roll', red, x + a, 2.5, z + s * 4, 2.5, 1.5, 2.5, 0, Math.PI / 2)
      put('roll', gold, x + a, 2.5, z + s * 4.8, 1, 0.3, 1, 0, Math.PI / 2)
    }
    if (i) {
      put('block', paints[i], x, 6.5, z, 19, 5, 8)
      for (const a of [-5, 0, 5]) put('ball', paints[i + 1], x + a, 9, z, 2.4, 2.4, 2.4)
    } else {
      put('roll', red, x + 3, 7, z, 3.5, 13, 3.5, Math.PI / 2, Math.PI / 2)
      put('roll', navy, x + 6, 12, z, 1.5, 6, 1.5)
      put('roll', gold, x + 6, 15, z, 2.3, 1, 2.3)
      put('block', blue, x - 6, 9, z, 8, 10, 8)
      put('block', cream, x - 6, 10, z, 5, 5, 8.2)
      put('block', gold, x - 6, 14, z, 10, 1, 10)
    }
  }

  const material = new THREE.MeshStandardMaterial({ roughness: 0.52 })
  function add(shape: Shape) {
    const list = copies[shape], mesh = new THREE.InstancedMesh(shapes[shape], material, list.length)
    list.forEach(({ matrix, color }, i) => { mesh.setMatrixAt(i, matrix); mesh.setColorAt(i, new THREE.Color(color)) })
    mesh.receiveShadow = true
    root.add(mesh)
  }
  add('block'); add('roll'); add('tip'); add('ball')
  return root
}
