import * as math from '../../math/api.ts'
import * as map from '../../map/api.ts'
import { distance, height } from './dunes.ts'

/** along, offset: where it starts on the way. */
export type Ramp = { x: number, z: number, dx: number, dz: number, along: number, offset: number }
export const RAMP = { long: 15, halfWidth: 3.6, high: 2.5 }
const RAMPS = [[1555, 3.5], [2585, -3.5], [3600, 3.5], [4565, -3.5], [5530, 0]] as const
/** From here, and this many meters long. Each one saves about 40 meters. */
const SHORTCUTS = [[720, 600], [1900, 620], [4800, 620]] as const

const forward = (track: map.Track, along: number, offset: number) => { const at = map.placeAt(track, along, offset); return { x: at.x, z: at.z, dx: Math.sin(at.heading), dz: Math.cos(at.heading) } }

/** Each ramp is only on one side, so nobody has to jump. */
export const ramps = (track: map.Track): Ramp[] => RAMPS.map(([along, offset]) => ({ ...forward(track, along, offset), along, offset }))

/** How much higher the ground is on a ramp. It gets steeper towards the end, where it stops suddenly. */
export function rampHeight(list: readonly Ramp[], x: number, z: number) {
  for (const ramp of list) {
    const px = x - ramp.x, pz = z - ramp.z, along = px * ramp.dx + pz * ramp.dz
    if (along > 0 && along < RAMP.long && Math.abs(pz * ramp.dx - px * ramp.dz) < RAMP.halfWidth) return RAMP.high * (along / RAMP.long) ** 1.3
  }
  return 0
}

export const shortcuts = (track: map.Track): map.Shortcut[] => SHORTCUTS.map(([from, far]) => {
  const a = map.placeAt(track, from), b = map.placeAt(track, from + far), length = Math.hypot(b.x - a.x, b.z - a.z)
  return { from, to: from + far, x: a.x, z: a.z, dx: (b.x - a.x) / length, dz: (b.z - a.z) / length, length, halfWidth: 7 }
})

/** Rocks on the way, and more of them on the shortcuts. There is always room to pass. */
export function rocks(track: map.Track, ways: readonly map.Shortcut[]): map.Rock[] {
  const list: map.Rock[] = [], add = (at: { x: number, z: number }, along: number, offset: number, seed: number, shortcut: number | null) =>
    list.push({ x: at.x, z: at.z, y: height(at.x, at.z), radius: math.mix(1.1, 1.9, math.scatter(seed, 52)), along, offset, shortcut })
  for (let along = 330, i = 0; along < track.finish! - 160; along += 105, i++) {
    const near = (at: number, before: number, after: number) => along > at - before && along < at + after
    // Nothing before or behind a ramp, at a checkpoint, or where a shortcut begins and ends
    if (RAMPS.some(([at]) => near(at, 50, 110)) || ways.some(({ from, to }) => near(from, 40, 60) || near(to, 60, 40)) || near(Math.round(along / track.lap) * track.lap, 35, 35)) continue
    const offset = (math.scatter(i, 50) * 2 - 1) * (track.halfWidth - 2)
    add(map.placeAt(track, along, offset), along, offset, i, null)
  }
  ways.forEach((way, k) => {
    for (let along = 90, i = 0; along < way.length - 70; along += 84, i++) {
      const offset = ((i + k) % 2 ? 1 : -1) * (1 + math.scatter(i + k * 20, 51) * 3.5)
      add(map.placeOnShortcut(way, along, offset), along, offset, 100 + i + k * 20, k)
    }
  })
  // Where a shortcut crosses the way, rocks of one would surprise everybody on the other
  return list.filter(rock => rock.shortcut === null ? ways.every(way => { const at = map.onShortcut(way, rock); return at.along < -10 || at.along > way.length + 10 || Math.abs(at.offset) > way.halfWidth + 4 }) : distance(rock.x, rock.z) > track.halfWidth + 4)
}
