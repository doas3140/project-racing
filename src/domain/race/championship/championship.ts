import * as race from '../api.ts'
import * as games from '../../games/api.ts'

/** round: which race it is, starting with 0. points: of each player. added: the points from the last race. winner: of the last race. */
export type Championship = { round: number, points: number[], added: number[], winner: number | null }
export const create = (): Championship => ({ round: 0, points: [0, 0], added: [0, 0], winner: null })

/** The points of the real NASCAR. The last race counts double, so the other player can still catch up there. */
const WIN = 55, SECOND = 35, FASTEST_LAP = 1, LAST_RACE = 2
export const RACES = games.CHAMPIONSHIP.length
export const raceOf = ({ round }: Championship) => games.CHAMPIONSHIP[round]
export const isLast = ({ round }: Championship) => round === RACES - 1
/** All races are done. Only true after the points of the last one were added. */
export const isOver = (championship: Championship) => isLast(championship) && championship.winner !== null

/** What each player gets for one race, without the stages. */
export function racePoints(racers: race.Racer[]) {
  const [first] = race.order(racers), best = racers.map(racer => race.bestLap(racer) ?? Infinity), fastest = best.indexOf(Math.min(...best))
  return racers.map((_, player) => ({ place: player === first ? WIN : SECOND, fastestLap: player === fastest && Number.isFinite(best[fastest]) ? FASTEST_LAP : 0 }))
}

/** Gives the points for a race that just ended. stages: the points that each player got during the race. */
export function addRace(championship: Championship, racers: race.Racer[], stages = racers.map(() => 0)) {
  const [first] = race.order(racers), times = isLast(championship) ? LAST_RACE : 1
  championship.added = racePoints(racers).map(({ place, fastestLap }, player) => (place + fastestLap + stages[player]) * times)
  championship.points = championship.points.map((points, player) => points + championship.added[player])
  championship.winner = first
}
export function nextRace(championship: Championship) { championship.round++; championship.winner = null }

/** The player with the most points. With the same points, the winner of the last race. */
export const leader = ({ points, winner }: Championship) => points[0] === points[1] ? winner ?? 0 : points[0] > points[1] ? 0 : 1
