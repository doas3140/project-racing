import * as THREE from 'three'
import type { CreateLand, Track } from '../../map/api.ts'
import { height } from './playroom.ts'
import { toys } from './toys.ts'

const cream = '#fff6db', slate = '#495379', ink = '#252948'

// The floor and the road follow the same folds as the wheels.
function mat(track: Track) {
  const positions: number[] = [], colors: number[] = [], faces: number[] = []
  const tint = new THREE.Color()
  function point(x: number, z: number, lift: number) {
    positions.push(x, height(x, z) + lift, z)
    colors.push(tint.r, tint.g, tint.b)
  }
  function face() {
    const n = positions.length / 3 - 4
    faces.push(n, n + 1, n + 2, n + 1, n + 3, n + 2)
  }
  const tiles = ['#7bd8c3', '#99e1c0', '#86d9db', '#a8e7d6']
  for (let x = -270; x < 270; x += 30) for (let z = -90; z < 360; z += 3) {
    tint.set(tiles[(x / 30 + 2 * Math.floor(z / 30) + 20) % 4])
    point(x, z, -0.06); point(x, z + 3, -0.06)
    point(x + 30, z, -0.06); point(x + 30, z + 3, -0.06)
    face()
  }
  const half = track.halfWidth
  for (let i = 0; i < track.count; i++) {
    function band(left: number, right: number, color: string) {
      tint.set(color)
      for (const k of [i, (i + 1) % track.count]) for (const side of [left, right]) {
        point(track.x[k] - track.dz[k] * side, track.z[k] + track.dx[k] * side, 0.02)
      }
      face()
    }
    const edge = Math.floor(i / 4) % 2 ? '#ff5956' : '#ffca32'
    for (const s of [-1, 1]) {
      band(s * half - 0.65, s * half + 0.65, edge)
      band(s * half - 0.85, s * half - 0.65, s < 0 ? ink : cream)
      band(s * half + 0.65, s * half + 0.85, s < 0 ? cream : ink)
    }
    const width = half - 0.85
    if (i < 3) {
      for (let j = 0; j < 16; j++) band((j - 8) * width / 8, (j - 7) * width / 8, (i + j) % 2 ? ink : cream)
    } else {
      band(-width, -0.16, slate)
      band(-0.16, 0.16, i % 10 < 4 ? cream : slate)
      band(0.16, width, slate)
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true }))
  mesh.receiveShadow = true
  return mesh
}

export const createLand: CreateLand = track => {
  const root = new THREE.Group().add(mat(track), toys(track))
  return { root, update() {} }
}
