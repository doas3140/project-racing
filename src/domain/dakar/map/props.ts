import * as THREE from 'three'
import * as style from '../../design/art-style/cartoon-kart/api.ts'
import * as math from '../../math/api.ts'
import * as map from '../../map/api.ts'
import { box, colored, join, round, type Batches, type Copy } from '../../map/scenery-parts.ts'
import { distance, END, height, way } from './dunes.ts'
import { RAMP, ramps } from './obstacles.ts'

/** Flags on both sides show the way. Left is red and right is blue. */
export function flags(track: map.Track, batches: Batches) {
  const spots: Copy[] = [], tints = [new THREE.Color('#e02a1c'), new THREE.Color('#1765e0')]
  for (let along = 20; along < track.finish!; along += 42) [-1, 1].forEach((side, i) => {
    const at = map.placeAt(track, along, side * (track.halfWidth + 1.5))
    spots.push({ x: at.x, z: at.z, y: height(at.x, at.z), along, angle: at.heading, tint: tints[i] })
  })
  const cloth = colored(new THREE.BoxGeometry(0.06, 0.95, 1.5).translate(0, 3.1, -0.8), '#ffffff')
  batches.add('Flag poles', round(0.07, 0.09, 4.2, [0, 1.6, 0], '#f4e7c8', 7), spots.map(({ tint: _, ...spot }) => spot), 24, true)
  batches.add('Flags', cloth, spots, 24, true)
}

/** A gate across the way, from the start to the finish. */
export function gates(track: map.Track, root: THREE.Group) {
  const red = style.paint('#e02a1c', 0.5), cream = style.paint(style.COLORS.cream, 0.6), yellow = style.paint(style.COLORS.yellow, 0.5), dark = style.paint(style.COLORS.dark, 0.6), half = track.halfWidth + 2
  for (let part = 0; part * track.lap <= track.finish! + 1; part++) {
    const end = part === 0 || (part + 1) * track.lap > track.finish! + 1, at = map.placeAt(track, part * track.lap), gate = new THREE.Group()
    const add = (size: [number, number, number], spot: [number, number, number], material: THREE.Material) => { const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material); mesh.position.set(...spot); mesh.castShadow = true; gate.add(mesh) }
    for (const side of [-1, 1]) {
      const x = at.x + Math.cos(at.heading) * side * half, z = at.z - Math.sin(at.heading) * side * half
      const low = height(x, z) - height(at.x, at.z)
      add([1, 12 - low, 1], [side * half, 3 + low / 2, 0], end ? red : yellow)
    }
    add([half * 2 + 1.6, 2, 0.8], [0, 9, 0], end ? cream : yellow)
    if (end) for (let i = 0; i < 26; i++) for (let k = 0; k < 2; k++) if ((i + k) % 2) add([half * 2 / 26, 1, 0.86], [(i - 12.5) * half * 2 / 26, 8.5 + k, 0], dark)
    if (!end) for (let i = 0; i < part; i++) add([0.5, 1.2, 0.86], [(i - (part - 1) / 2) * 1.3, 9, 0], dark)        // As many bars as the number of the checkpoint
    gate.position.set(at.x, height(at.x, at.z), at.z)
    gate.rotation.y = at.heading
    root.add(gate)
  }
}

function rock() {
  const shape = new THREE.IcosahedronGeometry(1, 1), p = shape.attributes.position
  for (let i = 0; i < p.count; i++) { const size = 0.82 + 0.36 * math.noise(p.getX(i) * 1.7 + 4, p.getZ(i) * 1.7 + p.getY(i)); p.setXYZ(i, p.getX(i) * size, p.getY(i) * size * 0.8, p.getZ(i) * size) }
  shape.computeVertexNormals()
  return colored(shape, '#ffffff')
}
function palm() {
  const parts = Array.from({ length: 6 }, (_, i) => round(0.2 - i * 0.012, 0.25 - i * 0.012, 1.05, [0.05 * i * i * 0.5, 0.4 + i, 0], i % 2 ? '#a8713f' : '#8f5c33', 8))
  for (let i = 0; i < 9; i++) for (const [out, down, size] of [[0.9, 0.05, 1], [2, -0.45, 0.8], [2.9, -1.25, 0.5]] as const) parts.push(colored(new THREE.BoxGeometry(1.25, 0.09, 0.62 * size).rotateZ(-0.25 - out * 0.22).translate(out, 6.1 + down, 0).rotateY(i * 0.7).translate(0.62, 0, 0), i % 2 ? '#4d9a3e' : '#72b544'))
  return join(parts)
}
function camel() {
  const fur = '#d79a55', dark = '#b67b3c'
  return join([
    box([0.95, 0.95, 2.2], [0, 1.95, 0], fur, 0.3), box([0.6, 0.75, 0.75], [0, 2.6, -0.1], dark, 0.25), box([0.42, 1.5, 0.45], [0, 2.55, 1.3], fur, 0.16), box([0.46, 0.45, 0.95], [0, 3.35, 1.62], fur, 0.16),
    box([1.02, 0.5, 0.9], [0, 2.2, -0.1], '#e02a1c', 0.1),
    ...[-1, 1].flatMap(s => [-0.8, 0.8].map(z => box([0.26, 1.65, 0.28], [s * 0.31, 0.75, z], dark, 0.08))),
    ...[-1, 1].map(s => box([0.08, 0.12, 0.12], [s * 0.24, 3.45, 1.75], '#2b2025')),
  ])
}
function tent() {
  return join([0, 1, 2, 3, 4, 5, 6, 7].map(i => colored(new THREE.CylinderGeometry(0.1, 3.4, 3.6, 1, 1, true, i * Math.PI / 4, Math.PI / 4).toNonIndexed().translate(0, 1.7, 0), i % 2 ? '#f7ead0' : '#e5532f')))
}

/** Wooden ramps, rocks that a car can hit, and yellow flags with arrows along the shortcuts. */
export function obstacles(track: map.Track, root: THREE.Group, batches: Batches) {
  const wood = style.paint('#b9793f', 0.8), dark = style.paint('#7d4b26', 0.85), red = style.paint('#e02a1c', 0.5), cream = style.paint(style.COLORS.cream, 0.6)
  const planks = 12, ground = track.ground!
  for (const ramp of ramps(track)) for (let i = 0; i < planks; i++) {
    const from = ramp.along + i * RAMP.long / planks, a = map.placeAt(track, from + 0.05, ramp.offset), b = map.placeAt(track, from + RAMP.long / planks - 0.05, ramp.offset), low = ground(a.x, a.z), high = ground(b.x, b.z)
    const plank = style.block([RAMP.halfWidth * 2, 0.22, RAMP.long / planks * 1.04], [(a.x + b.x) / 2, (low + high) / 2 - 0.08, (a.z + b.z) / 2], i > planks - 3 ? (i % 2 ? red : cream) : i % 2 ? wood : dark, 0.03)
    plank.rotation.set(-Math.atan2(high - low, RAMP.long / planks), a.heading, 0, 'YXZ')
    const under = style.block([RAMP.halfWidth * 2 - 0.5, 3, RAMP.long / planks], [(a.x + b.x) / 2, (low + high) / 2 - 1.68, (a.z + b.z) / 2], dark, 0.02)
    under.rotation.y = a.heading
    root.add(plank, under)
  }
  const tint = new THREE.Color('#a4553a'), paler = new THREE.Color('#c06c47')
  batches.add('Hard rocks', rock(), track.rocks!.map(({ x, y, z, radius, along, shortcut }, i) => ({ x, y: y + radius * 0.25, z, along: shortcut === null ? along : track.shortcuts![shortcut].from + along, angle: i * 2.1, tint: i % 2 ? tint : paler, scale: [radius, radius * 1.15, radius] as [number, number, number] })), 24, true)
  const yellow = new THREE.Color('#ffc31f'), spots: Copy[] = []
  for (const short of track.shortcuts!) for (let along = 15; along < short.length; along += 34) for (const side of [-1, 1]) {
    const at = map.placeOnShortcut(short, along, side * (short.halfWidth + 1))
    spots.push({ x: at.x, z: at.z, y: height(at.x, at.z), along: short.from + along, angle: at.heading, tint: yellow })
  }
  batches.add('Shortcut poles', round(0.06, 0.08, 3, [0, 1.2, 0], '#f4e7c8', 7), spots.map(({ tint: _, ...spot }) => spot), 24, true)
  batches.add('Shortcut flags', colored(new THREE.BoxGeometry(0.06, 0.75, 1.15).translate(0, 2.3, -0.62), '#ffffff'), spots, 24, true)
  for (const short of track.shortcuts!) {
    // A big arrow next to the way shows where it begins
    const at = map.placeOnShortcut(short, 42, short.halfWidth + 3), sign = new THREE.Group(), board = new THREE.Shape([[-1.7, -0.45], [0.5, -0.45], [0.5, -1.1], [2, 0], [0.5, 1.1], [0.5, 0.45], [-1.7, 0.45]].map(([x, y]) => new THREE.Vector2(x, y)))
    const arrow = new THREE.Mesh(new THREE.ExtrudeGeometry(board, { depth: 0.16, bevelEnabled: false }), style.paint('#ffc31f', 0.5))
    arrow.rotation.z = Math.PI / 2; arrow.position.set(0, 3.5, -0.2); arrow.castShadow = true
    sign.add(arrow, style.block([0.24, 3.4, 0.24], [0, 1.2, 0], dark, 0.04))
    sign.position.set(at.x, height(at.x, at.z), at.z)
    sign.rotation.y = at.heading
    root.add(sign)
  }
}

/** Rocks, palms, camels and a camp at both ends. share: how many, from 0 to 1. */
export function nature(track: map.Track, batches: Batches, share: number) {
  const scattered = (count: number, seed: number, near: number, far: number, big: [number, number]): Copy[] => Array.from({ length: Math.round(count) }, (_, i) => {
    const x = -60 + math.scatter(i, seed) * (END + 200), side = math.scatter(i, seed + 1) < 0.5 ? -1 : 1, size = math.mix(...big, math.scatter(i, seed + 2))
    const z = way(x) + side * (near + (far - near) * math.scatter(i, seed + 3) ** 2) * 1.2
    return { x, z, y: height(x, z) - 0.1 * size, along: Math.max(0, x), angle: math.scatter(i, seed + 4) * 6.28, scale: [size, size * (0.8 + 0.4 * math.scatter(i, seed + 5)), size] as [number, number, number] }
  }).filter(({ x, z }) => distance(x, z) > near && track.shortcuts!.every(short => { const at = map.onShortcut(short, { x, z }); return at.along < -5 || at.along > short.length + 5 || Math.abs(at.offset) > short.halfWidth + 5 }))
  const tints = ['#b7764a', '#cf9560', '#9c6547'].map(c => new THREE.Color(c))
  batches.add('Rocks', rock(), scattered(420 * (0.3 + 0.7 * share), 10, 17, 130, [0.5, 3.4]).map((r, i) => ({ ...r, tint: tints[i % 3] })), 16, true)
  // Palms grow in small groups
  batches.add('Palms', palm(), scattered(44, 20, 24, 90, [0.9, 1.3]).flatMap(at => [0, 1, 2, 3].slice(0, share > 0.5 ? 4 : 2).map(k => {
    const x = at.x + Math.cos(k * 2.1) * k * 2.6, z = at.z + Math.sin(k * 2.1) * k * 2.6
    return { ...at, x, z, y: height(x, z), angle: at.angle + k * 1.9 }
  })), 14, true)
  batches.add('Camels', camel(), scattered(46, 30, 20, 60, [0.9, 1.15]), 12, true)
  const camp = [0, END].flatMap((x, end) => [-1, 1].flatMap(side => [0, 1, 2].map(i => {
    const at = x - 24 + i * 15, z = way(at) + side * (24 + 4 * (i % 2))
    return { x: at, z, y: height(at, z), along: Math.max(0, at), angle: i + end, scale: [1.1, 1, 1.1] as [number, number, number] }
  })))
  batches.add('Tents', tent(), camp, 2, true)
}
