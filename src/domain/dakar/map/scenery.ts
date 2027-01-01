import * as math from '../../math/api.ts'
import * as map from '../../map/api.ts'
import { distance, END, height, way } from './dunes.ts'

/** Where something stands beside the way. scale: how big it is, compared to how it was drawn. */
export type Spot = { x: number, y: number, z: number, along: number, angle: number, scale: [number, number, number] }
/** Meters from the edge of the way to the posts of a gate. */
export const GATE_POST = 2
/** The arrow at the beginning of a shortcut. It stands beside it, as soon as there is room next to the way too. */
export function signSpot(short: map.Shortcut, halfWidth: number) {
  for (let along = 42; ; along += 3) { const at = map.placeOnShortcut(short, along, short.halfWidth + 3); if (along > 150 || distance(at.x, at.z) > halfWidth + 2.5) return at }
}

/** Everything beside the way. It is always the same, so what you see is also what you can hit. */
export function scenery(track: map.Track) {
  const scattered = (count: number, seed: number, near: number, far: number, big: [number, number]): Spot[] => Array.from({ length: count }, (_, i) => {
    const x = -60 + math.scatter(i, seed) * (END + 200), side = math.scatter(i, seed + 1) < 0.5 ? -1 : 1, size = math.mix(...big, math.scatter(i, seed + 2))
    const z = way(x) + side * (near + (far - near) * math.scatter(i, seed + 3) ** 2) * 1.2
    return { x, z, y: height(x, z) - 0.1 * size, along: Math.max(0, x), angle: math.scatter(i, seed + 4) * 6.28, scale: [size, size * (0.8 + 0.4 * math.scatter(i, seed + 5)), size] as [number, number, number] }
  }).filter(({ x, z }) => distance(x, z) > near && track.shortcuts!.every(short => { const at = map.onShortcut(short, { x, z }); return at.along < -5 || at.along > short.length + 5 || Math.abs(at.offset) > short.halfWidth + 5 }))
  return {
    rocks: scattered(420, 10, 17, 130, [0.5, 3.4]),
    // Palms grow in small groups
    palms: scattered(44, 20, 24, 90, [0.9, 1.3]).flatMap(at => [0, 1, 2, 3].map(k => {
      const x = at.x + Math.cos(k * 2.1) * k * 2.6, z = at.z + Math.sin(k * 2.1) * k * 2.6
      return { ...at, x, z, y: height(x, z), angle: at.angle + k * 1.9 }
    })),
    camels: scattered(46, 30, 20, 60, [0.9, 1.15]),
    tents: [0, END].flatMap((x, end) => [-1, 1].flatMap(side => [0, 1, 2].map((i): Spot => {
      const at = x - 24 + i * 15, z = way(at) + side * (24 + 4 * (i % 2))
      return { x: at, z, y: height(at, z), along: Math.max(0, at), angle: i + end, scale: [1.1, 1, 1.1] }
    }))),
  }
}

/** All of it stops a truck. Only the thin flags bend away. */
export function solids(track: map.Track): map.Solid[] {
  const { rocks, palms, camels, tents } = scenery(track)
  const stand = (spots: Spot[], radius: number, high: number) => spots.map(({ x, y, z, scale }) => ({ x, y, z, radius: radius * scale[0], high: high * scale[1] }))
  const posts = Array.from({ length: Math.round(track.finish! / track.lap) + 1 }, (_, part) => [-1, 1].map(side => map.placeAt(track, part * track.lap, side * (track.halfWidth + GATE_POST)))).flat()
  const signs = track.shortcuts!.map(short => signSpot(short, track.halfWidth))
  return [...stand(rocks, 1, 0.8), ...stand(palms, 0.4, 6), ...stand(camels, 0.95, 3), ...stand(tents, 2.9, 3),
    ...posts.map(({ x, z }) => ({ x, y: height(x, z), z, radius: 0.7, high: 10 })), ...signs.map(({ x, z }) => ({ x, y: height(x, z), z, radius: 0.3, high: 4 }))]
}
