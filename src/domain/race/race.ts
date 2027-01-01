import * as map from '../map/api.ts'

export const COUNTDOWN_SECONDS = 5, ROLLING_COUNTDOWN_SECONDS = 3
/** After the first player finishes, the other one has this long. */
export const WAIT_SECONDS = 90
/** When only the computer still drives, nobody wants to wait that long. */
export const WAIT_FOR_COMPUTER = 10

/** along: meters driven since the start line, negative on the grid. laps: the time of every finished lap. */
export type Racer = { index: number, along: number, laps: number[], lapStart: number, finished: number | null, wrongWay: number, stuck: number }

/** The grid has rows of two. Meters behind the start line, between the rows, and to the side of the middle. */
const FIRST = 9, ROW = 11, BEHIND = 3, ASIDE = 2.8

/** slot: the place on the grid, starting with 0. */
export function lineUp(track: map.Track, slot: number) {
  const second = slot % 2, along = -FIRST - Math.floor(slot / 2) * ROW - second * BEHIND, place = map.placeAt(track, along, second ? -ASIDE : ASIDE)
  const racer: Racer = { index: map.locate(track, place.x, place.z, -1).index, along, laps: [], lapStart: 0, finished: null, wrongWay: 0, stuck: 0 }
  return { place, racer }
}

/** Follows a car around the track. Returns true when it finishes a lap. */
export function follow(racer: Racer, track: map.Track, car: { x: number, z: number, vx: number, vz: number }, totalLaps: number, seconds: number, dt: number) {
  const place = map.locate(track, car.x, car.z, racer.index)
  let moved = place.along - ((racer.along % track.length) + track.length) % track.length
  if (moved > track.length / 2) moved -= track.length
  if (moved < -track.length / 2) moved += track.length
  racer.along += moved
  racer.index = place.index
  const ahead = car.vx * track.dx[place.index] + car.vz * track.dz[place.index]
  racer.wrongWay = ahead < -4 ? racer.wrongWay + dt : 0
  if (racer.finished !== null || racer.along < (racer.laps.length + 1) * track.lap) return false
  racer.laps.push(seconds - racer.lapStart)
  racer.lapStart = seconds
  if (racer.laps.length === totalLaps) racer.finished = seconds
  return true
}

/** The lap a player is on, starting with 1. */
export const lap = (racer: Racer, totalLaps: number) => Math.min(racer.laps.length + 1, totalLaps)
export const bestLap = (racer: Racer) => racer.laps.length ? Math.min(...racer.laps) : null

/** Player numbers, the first one is winning. */
export const order = (racers: Racer[]) => racers.map((_, i) => i).sort((a, b) =>
  (racers[a].finished ?? Infinity) - (racers[b].finished ?? Infinity) || racers[b].along - racers[a].along)

export function showTime(seconds: number | null) {
  if (seconds === null) return '–'
  const hundredths = Math.round(seconds * 100), minutes = Math.floor(hundredths / 6000)
  return minutes + ':' + ((hundredths % 6000) / 100).toFixed(2).padStart(5, '0')
}
