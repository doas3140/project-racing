import * as THREE from 'three'
import * as math from '../../math/api.ts'
import * as map from '../../map/api.ts'
import { batches, type Batches } from '../../map/scenery-parts.ts'
import { distance, END, height, way } from './dunes.ts'
import * as props from './props.ts'

const STEP = 5, BEFORE = -500, AFTER = END + 700, CHUNK = 40

// Small steps next to the way, and bigger ones far away
function sideways() {
  const values = [0]
  for (let v = 0, step = 3.5; v < 1500; v += step) { if (v > 60) step *= 1.16; values.push(v + step); values.unshift(-v - step) }
  return values
}

function sand(track: map.Track, material: THREE.Material) {
  const root = new THREE.Group(), across = sideways(), wide = across.length, count = Math.ceil((AFTER - BEFORE) / STEP)
  // Shortcuts have the same dark sand as the way
  const hard = (x: number, z: number) => (track.shortcuts ?? []).reduce((most, way) => { const at = map.onShortcut(way, { x, z }); return at.along < 0 || at.along > way.length ? most : Math.max(most, math.smoothstep(way.halfWidth + 3, way.halfWidth - 2, Math.abs(at.offset))) }, 0)
  const light = new THREE.Color('#f7d28c'), warm = new THREE.Color('#e9ab5c'), deep = new THREE.Color('#cf8440'), packed = new THREE.Color('#b9793f'), color = new THREE.Color()
  for (let from = 0; from < count; from += CHUNK) {
    const rows = Math.min(CHUNK, count - from) + 1, spots: number[] = [], normals: number[] = [], colors: number[] = [], faces: number[] = []
    for (let i = 0; i < rows; i++) {
      const x = BEFORE + (from + i) * STEP, middle = way(x)
      for (const v of across) {
        const z = middle + v, y = height(x, z), sx = (height(x + 1.5, z) - height(x - 1.5, z)) / 3, sz = (height(x, z + 1.5) - height(x, z - 1.5)) / 3, size = Math.hypot(sx, 1, sz)
        spots.push(x, y, z); normals.push(-sx / size, 1 / size, -sz / size)
        const patch = math.noise(x / 24, z / 24), slope = math.clamp(0.5 + (sx - sz) * 0.9)
        color.copy(warm).lerp(light, 0.35 + 0.5 * patch).lerp(deep, slope * 0.5).lerp(packed, Math.max(math.smoothstep(13.5, 8, distance(x, z)), hard(x, z)) * (0.6 + 0.25 * patch))
        colors.push(color.r, color.g, color.b)
      }
    }
    for (let i = 0; i < rows - 1; i++) for (let k = 0; k < wide - 1; k++) { const a = i * wide + k, b = a + wide; faces.push(a, a + 1, b, a + 1, b + 1, b) }
    const geometry = new THREE.BufferGeometry()
    for (const [name, values] of [['position', spots], ['normal', normals], ['color', colors]] as const) geometry.setAttribute(name, new THREE.Float32BufferAttribute(values, 3))
    geometry.setIndex(faces)
    const mesh = new THREE.Mesh(geometry, material)
    mesh.receiveShadow = true
    root.add(mesh)
  }
  return root
}

/** Sand hills, flags that show the way, and a gate at the start, at every checkpoint and at the finish. */
export const createLand: map.CreateLand = (track, nature) => {
  const root = new THREE.Group(), group: Batches = batches(root, track.length)
  group.matte.side = THREE.DoubleSide
  root.add(sand(track, group.matte))
  props.flags(track, group)
  props.gates(track, root)
  props.obstacles(track, root, group)
  props.nature(track, group, nature)
  return { root, update() {} }
}
