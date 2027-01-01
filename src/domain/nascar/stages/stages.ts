import type { Racer } from '../../race/api.ts'

/** Points at the end of a stage, for the first and the second player. Like in the real NASCAR. */
export const POINTS = [10, 9]
/** The first two stages end after this much of the race. The third one ends at the finish, where you get the points for the race. */
const ENDS = [0.33, 0.66]
export const COUNT = ENDS.length + 1

/** The laps after which a stage ends. */
export const ends = (laps: number) => ENDS.map(share => Math.floor(laps * share))

/** Every stage that is over: who won it and when. It comes from the lap times, so there is nothing more to remember. */
export function over(racers: Racer[], laps: number) {
  return ends(laps).flatMap(end => {
    const times = racers.map(racer => racer.laps.length < end ? Infinity : racer.laps.slice(0, end).reduce((sum, lap) => sum + lap, 0))
    const seconds = Math.min(...times)
    return Number.isFinite(seconds) ? [{ winner: times.indexOf(seconds), seconds }] : []
  })
}

/** All stage points of each player until now. */
export const points = (racers: Racer[], laps: number) => racers.map((_, player) => over(racers, laps).reduce((sum, { winner }) => sum + POINTS[winner === player ? 0 : 1], 0))

/** Which stage it is, starting with 1, and how many laps it still has. leader: the laps that the first player has finished. overtime: laps at the end that were added. */
export function now(leader: number, laps: number, overtime = 0) {
  const all = [...ends(laps), laps + overtime], stage = all.findIndex(end => leader < end)
  return stage < 0 ? { stage: COUNT, left: 0 } : { stage: stage + 1, left: all[stage] - leader }
}
