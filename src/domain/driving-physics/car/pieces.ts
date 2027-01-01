import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { COLORS, paint } from '../../design/art-style/cartoon-kart/api.ts'

export type Spot = [number, number, number]
export type Surface = THREE.Material
export const cream = paint(COLORS.cream, 0.38), trim = paint(COLORS.dark, 0.56)
export const alloy = paint(COLORS.metal, 0.28, 0.64), graphite = paint('#454553', 0.42, 0.36)
export const sides = [-1, 1]

export function piece(shape: THREE.BufferGeometry, at: Spot, surface: Surface) {
  const mesh = new THREE.Mesh(shape, surface)
  mesh.position.set(...at)
  return mesh
}

export function block(size: Spot, at: Spot, surface: Surface, radius: number, segments = 1) {
  return piece(new RoundedBoxGeometry(...size, segments, radius), at, surface)
}

export function turned(profile: [number, number][], at: Spot, surface: Surface, tilt: number) {
  return piece(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 20), at, surface).rotateX(tilt)
}

/** Bake the local transforms once. Each swappable assembly keeps one draw per finish. */
export function assemble(...pieces: THREE.Mesh[]) {
  const batches = new Map<Surface, THREE.BufferGeometry[]>()
  for (const mesh of pieces) {
    mesh.updateMatrix()
    const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry
    geometry.applyMatrix4(mesh.matrix)
    const surface = mesh.material as Surface
    if (!batches.has(surface)) batches.set(surface, [])
    batches.get(surface)!.push(geometry)
  }
  const part = new THREE.Group()
  for (const [material, shapes] of batches) {
    const mesh = new THREE.Mesh(mergeGeometries(shapes), material)
    mesh.castShadow = mesh.receiveShadow = true
    part.add(mesh)
  }
  return part
}

