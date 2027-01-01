import * as THREE from 'three'
import * as style from '../../design/art-style/cartoon-kart/api.ts'
import * as math from '../../math/api.ts'
import * as map from '../api.ts'
import { colored, join, round, type Batches, type Copy } from '../scenery-parts.ts'

function timber(w: number, h: number, length: number, color: string) {
  const x = w / 2, y = h / 2, b = 0.024
  const shape = new THREE.Shape([
    [-x + b, -y], [x - b, -y], [x, b - y], [x, y - b],
    [x - b, y], [b - x, y], [-x, y - b], [-x, b - y],
  ].map(([u, v]) => new THREE.Vector2(u, v)))
  const wood = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false })
  colored(wood.translate(0, 0, -length / 2), color)
  const { position, normal, color: tint } = wood.attributes
  for (let i = 0; i < position.count; i++) {
    const light = normal.getZ(i) > 0.9 ? 1.35 : 1 + 0.23 * position.getY(i) / h
    tint.setXYZ(i, tint.getX(i) * light, tint.getY(i) * light, tint.getZ(i) * light)
  }
  return wood
}

function grass() {
  const blades = []
  for (let i = 0; i < 10; i++) {
    const angle = 2.4 * i, r = 0.06 + math.scatter(i, 11) * 0.33, h = 0.31 + math.scatter(i, 12) * 0.31
    const blade = new THREE.ConeGeometry(0.081, h, 4, 1, true)
    blade.translate(0, h / 2, 0).rotateZ(-r * 1.65).translate(r, -0.07, 0).rotateY(angle)
    blades.push(colored(blade, ['#559c32', '#88bd31', '#b6d945'][i % 3]))
  }
  return join(blades)
}

function daisies() {
  const parts = []
  for (const [x, h, z, color] of [[-0.18, 0.45, 0, '#fff3d4'], [0.09, 0.62, -0.08, '#ffb440'], [0.21, 0.38, 0.14, '#fff3d4']] as const) {
    parts.push(colored(new THREE.CylinderGeometry(0.015, 0.02, h, 4, 1, true).translate(x, h / 2, z), '#599433'))
    const petals = new THREE.CylinderGeometry(0.13, 0.09, 0.057, 10)
    const p = petals.attributes.position
    for (let i = 0; i < p.count; i++) {
      if (Math.cos(Math.atan2(p.getX(i), p.getZ(i)) * 5) < 0) p.setXYZ(i, p.getX(i) * 0.63, p.getY(i), p.getZ(i) * 0.63)
    }
    const flower = join([colored(petals, color), round(0.04, 0.055, 0.04, [0, 0.04, 0], '#ff8823', 5)])
    parts.push(flower.rotateX(0.91).translate(x, h, z))
  }
  return join(parts)
}

export function fence(track: map.Track, batches: Batches, lamps: Copy[]) {
  const posts: Copy[] = [], rails: Copy[] = [], tufts: Copy[] = [], flowers: Copy[] = []
  const offset = track.wall + 0.48
  for (const side of [-1, 1]) {
    // Even spacing along the fence itself keeps boards short on the outside of a bend.
    const lengths = [0]
    let prev = map.placeAt(track, 0, side * offset)
    for (let i = 1; i <= track.count; i++) {
      const next = map.placeAt(track, i * track.step, side * offset)
      lengths.push(lengths[i - 1] + Math.hypot(next.x - prev.x, next.z - prev.z))
      prev = next
    }
    const total = lengths[track.count], count = Math.round(total / 3.55)
    let k = 1, a = prev
    for (let i = 0; i < count; i++) {
      const goal = (i + 1) / count * total
      while (lengths[k] < goal) k++
      const along = (k - 1 + (goal - lengths[k - 1]) / (lengths[k] - lengths[k - 1])) * track.step
      const b = map.placeAt(track, along, side * offset)
      const midX = (a.x + b.x) / 2, midZ = (a.z + b.z) / 2
      const angle = Math.atan2(b.x - a.x, b.z - a.z), length = Math.hypot(b.x - a.x, b.z - a.z)
      const tint = new THREE.Color().setScalar(0.8 + math.scatter(i, side) * 0.38)
      if (map.distanceTo(track, a.x, a.z) > track.wall + 0.2) {
        posts.push({ ...a, along, y: 0.5 + 0.1 * math.scatter(i, 8), angle: a.heading + 0.2 * (math.scatter(i, side) - 0.5), tint })
      }
      const x = midX + Math.cos(angle) * side * 0.15, z = midZ - Math.sin(angle) * side * 0.15
      if (map.distanceTo(track, x, z) > track.wall + 0.1) {
        rails.push({ x, z, along, angle, y: 0.038 * (math.scatter(i, 9) - 0.5), scale: [1, 1, length + 0.018], tint })
      }
      if (math.scatter(i, 12 * side) < 0.64) {
        const spot = map.placeAt(track, along, side * (offset + 0.89))
        const size = 0.62 + math.scatter(i, 7) * 0.63
        if (map.distanceTo(track, spot.x, spot.z) > track.wall + 1.1 &&
          !lamps.some(p => (p.x - spot.x) ** 2 + (p.z - spot.z) ** 2 < 1)) {
          const tuft: Copy = { ...spot, y: -0.055, angle: spot.heading + side * 1.57, along, scale: [size, size, size] }
          tufts.push(tuft)
          if (math.scatter(i, 51 * side) < 0.29) flowers.push(tuft)
        }
      }
      a = b
    }
  }
  batches.add('Fence posts', timber(0.26, 0.26, 1.39, '#a06a3f').rotateX(-Math.PI / 2), posts, 9, true)
  const board = timber(0.11, 0.215, 1, '#be8043')
  batches.add('Fence rails', join([board.clone().translate(0, 0.4, 0), board.translate(0, 0.91, 0)]), rails, 9, true)
  batches.add('Grass', grass(), tufts, 7, false)
  batches.add('Flowers', daisies(), flowers, 5, false)
}

function softSpot() {
  const data = new Uint8Array(128 * 128 * 4).fill(255)
  for (let i = 0; i < data.length / 4; i++) {
    const r = Math.hypot(i % 128 - 63.5, Math.floor(i / 128) - 63.5) / 63.5
    data[i * 4 + 3] = 255 * math.smoothstep(1, 0, r) ** 1.6
  }
  const texture = new THREE.DataTexture(data, 128, 128)
  texture.magFilter = texture.minFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

export function streetlights(track: map.Track, batches: Batches) {
  const lamps: Copy[] = [], count = Math.round(track.length / 36)
  for (let i = 0; i < count; i++) {
    const side = i % 2 ? 1 : -1, along = (i + 0.5) / count * track.length
    const at = map.placeAt(track, along, side * (track.wall + 1.22))
    if (map.distanceTo(track, at.x, at.z) < track.wall + 0.4) continue
    lamps.push({ ...at, along, y: 0, angle: at.heading + (side < 0 ? Math.PI : 0) })
  }
  const wood = '#a06b41', iron = '#415263'
  const pole = join([
    round(0.132, 0.202, 5.86, [0, 2.73, 0], wood),
    timber(0.23, 0.24, 3.42, '#bb804f').rotateY(Math.PI / 2).translate(1.47, 5.49, 0),
    timber(0.16, 0.15, 1.73, wood).rotateY(Math.PI / 2).rotateZ(Math.PI / 4).translate(0.61, 4.8, 0),
    round(0.213, 0.235, 0.49, [0, 0.15, 0], iron),
    round(0.172, 0.172, 0.14, [0, 4.04, 0], iron),
    round(0.092, 0.12, 0.32, [2.94, 5.24, 0], iron),
  ])
  const shade = join([round(0.14, 0.55, 0.29, [2.94, 4.99, 0], iron, 20), round(0.56, 0.56, 0.08, [2.94, 4.84, 0], '#657982', 20)])
  const metal = style.paint('#ffffff', 0.43, 0.42).clone()
  metal.vertexColors = true
  const bulb = style.glow('#ffe3a2', 0)
  const pool = new THREE.MeshBasicMaterial({ color: '#ffc16b', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, map: softSpot() })
  batches.add('Posts and brackets', pole, lamps, 4, true)
  batches.add('Lamp hoods', shade, lamps, 3, true, metal)
  batches.add('Globes', new THREE.SphereGeometry(0.35, 14, 10).scale(1, 1.13, 1).translate(2.94, 4.59, 0), lamps, 4, false, bulb)
  const pools = batches.add('Light pools', new THREE.PlaneGeometry(18, 15).rotateX(-Math.PI / 2).translate(5.41, 0.061, 0), lamps, 3, false, pool)
  function setDarkness(darkness: number) {
    bulb.emissiveIntensity = darkness * 7
    pool.opacity = darkness * 0.52
    for (const mesh of pools) mesh.visible = darkness > 0
  }
  setDarkness(0)
  return { lamps, setDarkness }
}
