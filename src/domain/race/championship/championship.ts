import * as race from '../api.ts'
import * as games from '../../games/api.ts'

/** round: which race it is, starting with 0. points: of each player. added: the points from the last race. winner: of the last race. */
export type Championship = { round: number, points: number[], added: number[], winner: number | null }
export const create = (): Championship => ({ round: 0, points: [0, 0], added: [0, 0], winner: null })

/** The last race counts double, so nobody has won before it. */
const WIN = 10, SECOND = 6, FASTEST_LAP = 2, LAST_RACE = 2
export const RACES = games.NAMES.length
export const raceOf = ({ round }: Championship) => games.NAMES[round]
export const isLast = ({ round }: Championship) => round === RACES - 1
/** All races are done. Only true after the points of the last one were added. */
export const isOver = (championship: Championship) => isLast(championship) && championship.winner !== null

/** Gives the points for a race that just ended. */
export function addRace(championship: Championship, racers: race.Racer[]) {
  const [first] = race.order(racers), best = racers.map(racer => race.bestLap(racer) ?? Infinity), fastest = best.indexOf(Math.min(...best)), times = isLast(championship) ? LAST_RACE : 1
  championship.added = racers.map((_, player) => ((player === first ? WIN : SECOND) + (player === fastest && Number.isFinite(best[fastest]) ? FASTEST_LAP : 0)) * times)
  championship.points = championship.points.map((points, player) => points + championship.added[player])
  championship.winner = first
}
export function nextRace(championship: Championship) { championship.round++; championship.winner = null }

/** The player with the most points. With the same points, the winner of the last race. */
export const leader = ({ points, winner }: Championship) => points[0] === points[1] ? winner ?? 0 : points[0] > points[1] ? 0 : 1
