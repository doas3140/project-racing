import * as THREE from 'three'
import * as math from '../../math/api.ts'
import * as map from '../api.ts'
import type { Site } from '../scenery-parts.ts'

const border = 26
function axis(points: number[], cell: number) {
  const values: number[] = [], start = Math.min(...points) - 120, end = Math.max(...points) + 120
  for (let x = start; x <= end; x += cell) values.push(x)
  for (let i = 1; i <= border; i++) {
    values.unshift(values[0] - cell - i * 1.35)
    values.push(values[values.length - 1] + cell + i * 1.35)
  }
  return values
}

export function meadow(track: map.Track, farms: Site[], material: THREE.Material, detail: number) {
  const cell = 3.5 / Math.sqrt(detail), xs = axis(track.x, cell), zs = axis(track.z, cell), width = xs.length
  const land = new THREE.PlaneGeometry(1, 1, width - 1, zs.length - 1)
  const p = land.attributes.position, colors = new Float32Array(p.count * 3)
  const grass = new THREE.Color('#62aa47'), lime = new THREE.Color('#bad44f'), straw = new THREE.Color('#efbf61')
  const edge = new THREE.Color('#aec96b'), ridge = new THREE.Color('#549c76'), distant = new THREE.Color('#51959a')
  const color = new THREE.Color()
  // Keep the entire triangle flat if any point on it could be within one metre of the wall.
  const flat = track.wall + 1.1 + cell * Math.SQRT2
  for (let j = 0; j < zs.length; j++) for (let i = 0; i < width; i++) {
    const x = xs[i], z = zs[j], index = j * width + i, d = map.distanceTo(track, x, z)
    const rise = math.smoothstep(flat, 53, d), far = math.smoothstep(90, 245, d), horizon = math.smoothstep(265, 485, d)
    let y = rise * (2 + 11 * math.noise(x * 0.016 + 5, z * 0.016 + 9) + 1.6 * math.noise(x * 0.045, z * 0.045))
    y += far * (8 + 37 * math.noise(x / 104, z / 104)) + horizon * (18 + 57 * math.noise(x / 154 + 31, z / 154))
    for (const site of farms) {
      const r2 = (site.x - x) ** 2 + (site.z - z) ** 2
      if (r2 < 28 ** 2) y = math.mix(y, 2.4 * math.smoothstep(flat, 23, d), math.smoothstep(28, 14, Math.sqrt(r2)))
    }
    p.setXYZ(index, x, y - 0.055, z)
    const patch = math.noise(x / 30 + 20, z / 30), fleck = math.noise(x / 9, z / 9)
    color.copy(grass).lerp(lime, 0.76 * patch + 0.24 * fleck)
      .lerp(straw, 0.64 * math.smoothstep(0.61, 0.91, math.noise(x / 68, z / 68 + 50)))
      .lerp(edge, math.smoothstep(track.wall + 2, track.halfWidth, d) * (0.46 + fleck * 0.4))
      .lerp(ridge, far * 0.84).lerp(distant, horizon * 0.9)
      .multiplyScalar(0.93 + 0.14 * fleck + 0.06 * (math.scatter(x, z) - 0.5))
    color.toArray(colors, index * 3)
  }
  land.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  land.computeVertexNormals()
  const field = new THREE.Mesh(land, material)
  field.name = 'Meadow'
  field.receiveShadow = true

  // Sample the rendered triangle, including its diagonal, for roots and stones.
  function ground(x: number, z: number) {
    const u = (x - xs[border]) / cell + border, v = (z - zs[border]) / cell + border
    const i = Math.floor(u), j = Math.floor(v), a = j * width + i, b = a + width + 1
    const dx = u - i, dz = v - j
    if (dx + dz <= 1) return p.getY(a) * (1 - dx - dz) + p.getY(a + 1) * dx + p.getY(a + width) * dz
    return p.getY(b) * (dx + dz - 1) + p.getY(b - 1) * (1 - dx) + p.getY(b - width) * (1 - dz)
  }
  return { field, ground }
}

