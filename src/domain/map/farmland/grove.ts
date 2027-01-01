import * as THREE from 'three'
import * as math from '../../math/api.ts'
import * as map from '../api.ts'
import { colored, join, type Batches, type Copy, type Site, type XYZ } from '../scenery-parts.ts'

function clump(at: XYZ, size: XYZ, light: number) {
  const g = colored(new THREE.IcosahedronGeometry(1, 1), '#ffffff')
  const p = g.attributes.position, c = g.attributes.color
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
    const n = math.noise(2 * x + z + at[0], 2 * y - z + at[1]) - 0.5
    const radius = 1 + 0.16 * n, shade = light * (0.8 + y * 0.29 + n * 0.26)
    p.setXYZ(i, radius * x, radius * y, radius * z)
    c.setXYZ(i, shade * (1 + y * 0.15), shade, shade * (1 - y * 0.15))
  }
  return g.scale(...size).translate(...at)
}

function tree() {
  const parts = [
    colored(new THREE.CylinderGeometry(0.21, 0.38, 4.1, 9, 1, true).translate(0, 1.65, 0), '#945631'),
    colored(new THREE.CylinderGeometry(0.34, 0.55, 0.78, 9, 1, true).translate(0, 0.09, 0), '#814626'),
  ]
  for (const side of [-1, 1]) {
    const fork = new THREE.CylinderGeometry(0.12, 0.2, 1.86, 7, 1, true)
    parts.push(colored(fork.rotateZ(side * 0.73).translate(-side * 0.59, 2.71, 0), '#995d33'))
  }
  const leaves = join([
    clump([0, 4.43, 0], [1.93, 1.97, 1.86], 0.9),
    clump([-1.27, 4.04, 0.24], [1.3, 1.32, 1.31], 0.91),
    clump([1.22, 3.86, -0.07], [1.22, 1.21, 1.35], 0.8),
    clump([0.24, 4.18, 1.22], [1.4, 1.43, 1.19], 0.95),
    clump([-0.27, 4.44, -1.26], [1.45, 1.37, 1.16], 1),
    clump([0.91, 5.41, -0.42], [1.37, 1.25, 1.34], 1.11),
    clump([-0.41, 5.85, 0.28], [1.55, 1.4, 1.47], 1.24),
  ])
  return { trunk: join(parts), leaves }
}

export function grove(track: map.Track, batches: Batches, ground: (x: number, z: number) => number, clearings: Site[], share: number) {
  const trees: (Copy & { distance: number })[] = [], bushes: Copy[] = [], rocks: Copy[] = []
  const occupied = clearings.map(site => ({ ...site, radius: 11 }))
  const greens = ['#67b33c', '#9dca38', '#50ad4e', '#79be36', '#3a9d55', '#ffb52e', '#f2812e', '#edcc3e']
  function plant(i: number, kind: 'tree' | 'bush' | 'rock') {
    const tall = kind === 'tree', along = math.scatter(i, 1) * track.length
    const size = 0.79 + math.scatter(i, 2) * 0.53, shape = math.scatter(i, 3)
    const width = size * (tall && shape < 0.29 ? 0.76 : tall && shape > 0.74 ? 1.19 : 1)
    const height = size * (tall && shape < 0.29 ? 1.24 : tall && shape > 0.74 ? 0.86 : 1)
    const radius = width * (tall ? 2.8 : 1.85)
    const side = math.scatter(i, 4) < 0.5 ? 1 : -1
    const min = track.wall + radius + (tall ? 5.25 : 1.7)
    const away = min + math.scatter(i, 5) ** 2 * (tall ? 83 : 25)
    const { x, z } = map.placeAt(track, along, side * away)
    const d = map.distanceTo(track, x, z)
    if (d < min || occupied.some(p => (p.x - x) ** 2 + (p.z - z) ** 2 < (p.radius + radius) ** 2)) return
    const sample = math.scatter(i, 6)
    const color = kind === 'rock' ? '#afa297' : greens[Math.floor(sample ** 1.35 * (tall ? greens.length : 5))]
    const copy: Copy = { x, z, y: ground(x, z), along, angle: math.scatter(i, 7) * 6.28, scale: [width, height, width], tint: new THREE.Color(color) }
    if (tall) trees.push({ ...copy, distance: d })
    else if (kind === 'rock') rocks.push(copy)
    else bushes.push(copy)
    occupied.push({ ...copy, radius })
  }
  for (let i = 0; i < 2500 && trees.length < 490 * share; i++) plant(i, 'tree')
  for (let i = 3000; i < 4400 && bushes.length < 240 * share; i++) plant(i, 'bush')
  for (let i = 4500; i < 5100 && rocks.length < 94 * share; i++) plant(i, 'rock')

  const model = tree()
  trees.sort((a, b) => a.distance - b.distance)
  const near = trees.slice(0, 235 * share), far = trees.slice(235 * share)
  batches.add('Trunks', model.trunk, trees.map(({ tint: _, ...tree }) => tree), 7, true)
  batches.add('Orchard', model.leaves, near, 8, true)
  batches.add('Woodland', model.leaves, far, 7, false)
  batches.add('Hedges', join([
    clump([0, 0.48, 0], [1, 1, 0.92], 1.13), clump([0.91, 0.25, 0.15], [0.83, 0.77, 0.67], 0.96),
    clump([-0.84, 0.27, -0.22], [0.77, 0.71, 0.76], 0.88),
  ]), bushes, 6, false)
  batches.add('Boulders', join([
    clump([0, 0.24, 0], [1.23, 0.98, 0.94], 1.04), clump([1.03, 0.12, 0.22], [0.62, 0.48, 0.63], 0.86),
  ]), rocks, 4, false)
}

