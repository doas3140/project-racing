import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

type Spot = [number, number, number]
function place(geometry: THREE.BufferGeometry, material: THREE.Material, at: Spot) {
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(...at)
  mesh.castShadow = mesh.receiveShadow = true
  return mesh
}

/** A block with soft edges. size is width, height, length. */
export const block = (size: Spot, at: Spot, material: THREE.Material, round = 0.07) =>
  place(new RoundedBoxGeometry(...size, 3, Math.min(round, ...size.map(s => s / 2 - 0.001))), material, at)

const BALL = new THREE.SphereGeometry(1, 32, 24)
/** A ball that can be stretched into an egg. */
export function egg(radius: Spot, at: Spot, material: THREE.Material) {
  const mesh = place(BALL, material, at)
  mesh.scale.set(...radius)
  return mesh
}

/** A round stick between two points. */
export function stick(from: Spot, to: Spot, radius: number, material: THREE.Material) {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), way = b.clone().sub(a)
  const mesh = place(new THREE.CapsuleGeometry(radius, way.length(), 6, 14), material, a.add(b).multiplyScalar(0.5).toArray())
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.normalize())
  return mesh
}

/** A round disc like a wheel, standing up and facing sideways. */
export function disc(radius: number, width: number, at: Spot, material: THREE.Material) {
  const mesh = place(new THREE.CylinderGeometry(radius, radius, width, 28), material, at)
  mesh.rotation.z = Math.PI / 2
  return mesh
}

export const group = (...parts: THREE.Object3D[]) => new THREE.Group().add(...parts)

/** Frees the memory of everything inside. */
export function dispose(object: THREE.Object3D) {
  object.traverse(child => {
    if (!(child instanceof THREE.Mesh)) return
    child.geometry.dispose()
    for (const material of [child.material].flat()) { material.map?.dispose(); material.dispose() }
  })
}
