import * as math from '../math/api.ts'

/**
 * A lane on the right, next to the start. from and to: where it is, in meters from the start line, negative before it.
 * entry: where a car can drive into it. lane and box: meters to the right of the middle. boxes: where each player stops.
 */
export type PitLane = { from: number, to: number, entry: readonly [number, number], lane: number, box: number, boxes: readonly number[] }

/** A rock that a car can hit. along, offset: where it is on the road, or on its shortcut. */
export type Rock = { x: number, y: number, z: number, radius: number, along: number, offset: number, shortcut: number | null }
/** Anything else that stops a car, such as a tree. high: a car that flies higher than this many meters gets over it. */
export type Solid = { x: number, y: number, z: number, radius: number, high?: number }
/** A straight way that is shorter than the road. from, to: meters along the road. It leads from x, z in the direction of dx, dz. */
export type Shortcut = { from: number, to: number, x: number, z: number, dx: number, dz: number, length: number, halfWidth: number }

/**
 * The middle of the road as a closed line of points, about 1 meter apart.
 * lap: meters of one lap. On a way from A to B, meters of one part.
 * finish: meters from A to B. After that the line only leads back to A, far away from everything. Without it, the track is a circle.
 * ground: how high the ground is. Without it, everything is flat.
 * boxesEvery: meters between two rows of surprise boxes.
 * stands: where the grandstands are, as meters along the road and to the side.
 * x, z: where each point is. dx, dz: which way the road goes there. bend: 1 / radius, positive to the left.
 */
export type Track = {
  pitLane?: PitLane, rocks?: readonly Rock[], solids?: readonly Solid[], shortcuts?: readonly Shortcut[]
  boxesEvery?: number
  count: number, step: number, length: number, halfWidth: number, wall: number, lap: number, finish?: number, ground?: (x: number, z: number) => number, stands: readonly (readonly [number, number])[]
  x: number[], z: number[], dx: number[], dz: number[], bend: number[]
}
export type Place = { index: number, along: number, offset: number }

// Points that are the same distance apart.
function even(points: number[][], step: number) {
  const walked = [0]
  for (let i = 0; i < points.length; i++) {
    const a = points[i], b = points[(i + 1) % points.length]
    walked.push(walked[i] + Math.hypot(b[0] - a[0], b[1] - a[1]))
  }
  const length = walked[points.length], count = Math.round(length / step), result: number[][] = []
  for (let k = 0, i = 0; k < count; k++) {
    const goal = k / count * length
    while (walked[i + 1] < goal) i++
    const share = (goal - walked[i]) / (walked[i + 1] - walked[i]), a = points[i], b = points[(i + 1) % points.length]
    result.push([math.mix(a[0], b[0], share), math.mix(a[1], b[1], share)])
  }
  return { points: result, length }
}

const STANDS = [[-32, -17.5], [16, -17.5], [52, 17.5]] as const

/** Makes a smooth road through the drawn points. `wall` is how far the fence is from the middle. */
export function build(drawn: readonly (readonly [number, number])[], { scale, halfWidth, wall, smoothing, stands = STANDS, centered = true, pitLane }: { pitLane?: PitLane, scale: number, halfWidth: number, wall: number, smoothing: number, stands?: Track['stands'], centered?: boolean }): Track {
  const xs = drawn.map(p => p[0]), ys = drawn.map(p => p[1])
  const middle = !centered ? [0, 0] : [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]
  let line = even(drawn.map(p => [(p[0] - middle[0]) * scale, (p[1] - middle[1]) * scale]), 1).points
  const n = line.length
  for (let pass = 0; pass < smoothing; pass++) {
    line = line.map((p, i) => { const a = line[(i + n - 1) % n], b = line[(i + 1) % n]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4] })
  }
  const { points, length } = even(line, 1), count = points.length, at = (i: number) => points[(i + count) % count]
  const dx: number[] = [], dz: number[] = []
  for (let i = 0; i < count; i++) {
    const a = at(i - 1), b = at(i + 1), size = Math.hypot(b[0] - a[0], b[1] - a[1])
    dx.push((b[0] - a[0]) / size); dz.push((b[1] - a[1]) / size)
  }
  const step = length / count
  const bend = dx.map((_, i) => {
    const a = (i + count - 3) % count, b = (i + 3) % count
    return (dz[a] * dx[b] - dx[a] * dz[b]) / (6 * step)
  })
  return { count, step, length, halfWidth, wall, lap: length, pitLane, stands, x: points.map(p => p[0]), z: points.map(p => p[1]), dx, dz, bend }
}

/** Where a position is on the track. `near` is the last known index, or -1 to look everywhere. offset is positive on the right. */
export function locate(track: Track, x: number, z: number, near: number): Place {
  let best = 0, bestDistance = Infinity
  const from = near < 0 ? 0 : near - 40, to = near < 0 ? track.count : near + 40
  for (let k = from; k < to; k++) {
    const i = (k + track.count) % track.count, distance = (track.x[i] - x) ** 2 + (track.z[i] - z) ** 2
    if (distance < bestDistance) { best = i; bestDistance = distance }
  }
  const px = x - track.x[best], pz = z - track.z[best], dx = track.dx[best], dz = track.dz[best]
  return { index: best, along: best * track.step + px * dx + pz * dz, offset: pz * dx - px * dz }
}

/** The position `along` meters from the start line and `offset` meters to the right. */
export function placeAt(track: Track, along: number, offset = 0) {
  const steps = ((along % track.length) + track.length) % track.length / track.step
  const a = Math.floor(steps) % track.count, b = (a + 1) % track.count, share = steps - Math.floor(steps)
  const dx = math.mix(track.dx[a], track.dx[b], share), dz = math.mix(track.dz[a], track.dz[b], share)
  return { x: math.mix(track.x[a], track.x[b], share) - dz * offset, z: math.mix(track.z[a], track.z[b], share) + dx * offset, heading: Math.atan2(dx, dz) }
}

/** Distance to the middle of the road, for placing scenery. */
export function distanceTo(track: Track, x: number, z: number) {
  let best = Infinity, index = 0
  for (let i = 0; i < track.count; i += 6) { const d = (track.x[i] - x) ** 2 + (track.z[i] - z) ** 2; if (d < best) { best = d; index = i } }
  for (let k = index - 6; k <= index + 6; k++) { const i = (k + track.count) % track.count; best = Math.min(best, (track.x[i] - x) ** 2 + (track.z[i] - z) ** 2) }
  return Math.sqrt(best)
}

/** Meters from the start line, negative before it. */
export const fromLine = (track: Track, along: number) => { const meters = ((along % track.length) + track.length) % track.length; return meters > track.length / 2 ? meters - track.length : meters }

/** Is this place on the asphalt of the pit lane? */
export function inPitLane(track: Track, { along, offset }: Place) {
  if (!track.pitLane || offset < track.halfWidth) return false
  const meters = fromLine(track, along)
  return meters > track.pitLane.from && meters < track.pitLane.to
}

/** Where a position is on a shortcut. offset is positive on the right. */
export function onShortcut({ x, z, dx, dz }: Shortcut, at: { x: number, z: number }) {
  const px = at.x - x, pz = at.z - z
  return { along: px * dx + pz * dz, offset: pz * dx - px * dz }
}
/** The position on a shortcut. */
export const placeOnShortcut = ({ x, z, dx, dz }: Shortcut, along: number, offset = 0) => ({ x: x + dx * along - dz * offset, z: z + dz * along + dx * offset, heading: Math.atan2(dx, dz) })
/** Is this place on the hard sand of a shortcut? */
export const inShortcut = ({ shortcuts = [] }: Track, at: { x: number, z: number }) => shortcuts.some(way => { const { along, offset } = onShortcut(way, at); return along > 0 && along < way.length && Math.abs(offset) < way.halfWidth })
