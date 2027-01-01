import * as THREE from 'three'

/** The same small shape many times. Each copy gets four random numbers, called seed. */
export function instanced(base: THREE.BufferGeometry, count: number) {
  const geometry = new THREE.InstancedBufferGeometry(), seeds = new Float32Array(count * 4)
  geometry.index = base.index
  geometry.setAttribute('position', base.attributes.position)
  geometry.setAttribute('uv', base.attributes.uv)
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random()
  geometry.setAttribute('seed', new THREE.InstancedBufferAttribute(seeds, 4))
  return geometry
}
