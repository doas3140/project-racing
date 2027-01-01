import type { Road } from '../../conditions/road/road.ts'
import * as tires from '../../driving-physics/car/tires/api.ts'
import * as math from '../../math/api.ts'

/** One fast lap alone on the track, before the race. The players drive it by themselves, and the times decide who starts where.
 * times: of the players, null without a lap. field: of the other drivers. board: seconds that everybody sees the result, or null while driving. */
export type Qualifying = { times: (number | null)[], field: number[], board: number | null }
/** The cars start the lap already rolling, this many meters before the line, this fast, in meters per second. */
export const ROLLING = { meters: 230, speed: 45 }
/** After the first player is done, the other one has this long. Nobody gets longer than the longest. */
const WAIT = 25, LONGEST = 130
export const BOARD_SECONDS = 7
/** The time of the best and the worst other driver, in seconds, on a dry road. */
const BEST = 62.5, WORST = 74

export function create(count: number, road: Road, random = Math.random): Qualifying {
  const grip = Math.max(...tires.TIRES.map(tire => tires.grip(tire, road.wetness, road.temperature, road.snow)))
  return { times: [null, null], field: Array.from({ length: count }, (_, i) => (math.mix(BEST, WORST, i / (count - 1)) + (random() - 0.5) * 1.6) / Math.sqrt(grip)), board: null }
}

/** One step. seconds: since the start of the session. Returns true when the race can start. skip: nobody wants to look at the board any longer. */
export function update(state: Qualifying, seconds: number, skip: boolean, dt: number) {
  if (state.board !== null) { state.board -= dt; return state.board <= 0 || skip }
  const done = state.times.filter(time => time !== null).length, first = Math.min(...state.times.map(time => time ?? Infinity))
  if (done === state.times.length || seconds > LONGEST || seconds > first + ROLLING.meters / ROLLING.speed + WAIT) state.board = BOARD_SECONDS
  return false
}

/** Everybody from the fastest to the slowest. 0 and 1 are the players, then come the others. Without a time you start at the back. */
export const order = ({ times, field }: Qualifying) => [...times, ...field].map((time, who) => ({ who, time })).sort((a, b) => (a.time ?? Infinity) - (b.time ?? Infinity) || a.who - b.who)
/** The place on the grid for each of them, starting with 0. */
export function slots(state: Qualifying) {
  const places = order(state)
  return places.map((_, who) => places.findIndex(place => place.who === who))
}
