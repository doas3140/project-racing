import type { State } from '../../game/state.ts'
import * as race from '../api.ts'
import * as championship from '../championship/api.ts'

/** Who stands at the top: the winner of the race, or the champion after the last race of a championship. */
export function top(state: State) {
  const { championship: now } = state, final = !!now && championship.isOver(now)
  return { player: final ? championship.leader(now) : race.order(state.players.map(({ racer }) => racer))[0], final }
}
