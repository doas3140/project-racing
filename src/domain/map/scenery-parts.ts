import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import * as style from '../design/art-style/cartoon-kart/api.ts'

export type XYZ = [number, number, number]
export type Site = { x: number, z: number, along: number, angle: number }
export type Copy = Site & { y: number, scale?: XYZ, tint?: THREE.Color }

export function colored(geometry: THREE.BufferGeometry, color: string) {
  const values = new Float32Array(geometry.attributes.position.count * 3), c = new THREE.Color(color)
  for (let i = 0; i < values.length; i += 3) c.toArray(values, i)
  geometry.setAttribute('color', new THREE.BufferAttribute(values, 3))
  return geometry
}

export function box(size: XYZ, at: XYZ, color: string, radius = 0, tilt = 0) {
  const g = radius ? new RoundedBoxGeometry(...size, 1, radius) : new THREE.BoxGeometry(...size)
  return colored(g.rotateZ(tilt).translate(...at), color)
}

export function round(top: number, bottom: number, height: number, at: XYZ, color: string, sides = 12) {
  return colored(new THREE.CylinderGeometry(top, bottom, height, sides).translate(...at), color)
}

export function join(parts: THREE.BufferGeometry[]) {
  return mergeGeometries(parts.map(g => {
    g.deleteAttribute('uv')
    return g.index ? g.toNonIndexed() : g
  }))
}

export function batches(root: THREE.Group, length: number) {
  // Vertex colors belong to the scenery only. Leave the shared paint cache untouched.
  const matte = style.paint('#ffffff', 0.93).clone()
  matte.vertexColors = true
  const snow = { value: 0 }
  style.snowy(matte, snow)
  const matrix = new THREE.Matrix4(), turn = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0)
  const position = new THREE.Vector3(), scale = new THREE.Vector3()

  function add(name: string, geometry: THREE.BufferGeometry, list: Copy[], chunks: number, shadow: boolean, material: THREE.Material = matte) {
    const groups = Array.from({ length: chunks }, () => [] as Copy[])
    for (const copy of list) {
      const along = THREE.MathUtils.euclideanModulo(copy.along, length)
      groups[Math.floor(along / length * chunks)].push(copy)
    }
    const meshes: THREE.InstancedMesh[] = []
    for (const group of groups) {
      if (!group.length) continue
      const mesh = new THREE.InstancedMesh(geometry, material, group.length)
      group.forEach(({ x, y, z, angle, scale: size, tint }, i) => {
        position.set(x, y, z)
        if (size) scale.set(...size)
        else scale.setScalar(1)
        mesh.setMatrixAt(i, matrix.compose(position, turn.setFromAxisAngle(up, angle), scale))
        if (tint) mesh.setColorAt(i, tint)
      })
      mesh.name = name
      mesh.castShadow = shadow
      mesh.receiveShadow = material instanceof THREE.MeshStandardMaterial
      mesh.computeBoundingSphere()
      root.add(mesh)
      meshes.push(mesh)
    }
    return meshes
  }
  return { add, matte, snow }
}

export type Batches = ReturnType<typeof batches>
