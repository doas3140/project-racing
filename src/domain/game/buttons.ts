import * as games from '../games/api.ts'
import * as championship from '../race/championship/api.ts'
import type { State } from './state.ts'

/** Every button in the menus. leave0 and leave1 remove the controller of player 1 or 2. */
export type Button = 'play' | 'players1' | 'players2' | 'watch' | 'championship' | 'next' | 'formula' | 'nascar' | 'dakar' | 'toys' | 'laps5' | 'laps10' | 'swap' | 'leave0' | 'leave1' | 'controllers' | 'resume' | 'fullScreen' | 'brightness' | 'openMenu'

// How the buttons lie on the screen, so a stick can move between them.
// The button that turns controllers off is for the mouse only. A controller that presses it could not turn them on again.
const MENU: Button[][] = [['leave0', 'play', 'leave1'], ['leave0', 'players1', 'players2', 'leave1'], ['leave0', 'championship', 'watch', 'leave1'], ['leave0', 'formula', 'nascar', 'dakar', 'toys', 'leave1'], ['leave0', 'laps5', 'laps10', 'leave1'], ['leave0', 'swap', 'leave1']]
const PAUSE: Button[][] = [['resume'], ['fullScreen'], ['brightness'], ['openMenu']]
const isLeave = (button: Button) => button === 'leave0' || button === 'leave1'

/** The way on after a race: the same race again, the next one of a championship, or a new championship. */
export const onward = ({ championship: now }: State): Button => !now ? 'play' : championship.isOver(now) ? 'championship' : 'next'

/** The buttons that can be pressed now, row by row. Empty while racing. */
export function rows(state: State): Button[][] {
  const { phase, paused, series: chosen, controls: { seats, touch } } = state
  if (phase === 'results') return [[onward(state), 'openMenu']]
  if (phase !== 'menu') return paused ? PAUSE : []
  return MENU.filter(row => (!games.SERIES[chosen].parts || !row.includes('laps5')) && (!touch || !row.includes('players2'))).map(row => row.filter(button => !isLeave(button) || seats[Number(button.at(-1))] !== null))
}

/** Where the selection goes. x: 1 is right, y: 1 is down. Without a move it only makes sure that a real button is selected. */
export function move(all: Button[][], selected: Button | null, x: number, y: number): Button | null {
  if (!all.length) return null
  const at = all.findIndex(row => row.includes(selected!))
  if (at < 0) return all.flat().find(button => !isLeave(button))!
  const row = all[Math.max(0, Math.min(all.length - 1, at + y))]
  if (y) return row.includes(selected!) ? selected : row.find(button => !isLeave(button))!
  return row[Math.max(0, Math.min(row.length - 1, row.indexOf(selected!) + x))]
}
