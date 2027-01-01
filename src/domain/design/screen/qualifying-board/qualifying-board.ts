import './qualifying-board.css'
import * as drivers from '../../../driver/api.ts'
import type { State } from '../../../game/state.ts'
import * as games from '../../../games/api.ts'
import * as race from '../../../race/api.ts'
import { PLAYER_COLORS } from '../player-panel/api.ts'

/** The times of the lap before the race, and so where everybody starts. */
export function createQualifyingBoard() {
  const root = document.createElement('div')
  root.className = 'dialog qualifying-board'
  root.innerHTML = '<div data-touch="press"><h2>Starting order</h2><ol></ol><p></p></div>'
  const list = root.querySelector('ol')!, line = root.querySelector('p')!
  let shown = ''
  function update({ series, qualifying, players, phase }: State) {
    const session = games.QUALIFYING[series], field = games.FIELD[series]
    root.hidden = !session || !qualifying || qualifying.board === null || phase !== 'race'
    if (!session || !qualifying || root.hidden) return
    const text = 'The race starts in ' + Math.ceil(qualifying.board!)
    if (line.textContent !== text) line.textContent = text
    const now = JSON.stringify([qualifying.times, qualifying.field, players.map(({ driver }) => driver)])
    if (now === shown) return
    shown = now
    const order = session.order(qualifying), best = order[0].time
    list.innerHTML = order.map(({ who, time }, i) => {
      const player = players[who], color = player ? PLAYER_COLORS[who] : field?.COLORS[who - players.length]
      const name = player ? '<span class="face">' + drivers.face(player.driver, color!) + '</span>' + drivers.NAMES[player.driver] : '<i></i>Car ' + (who - players.length + 1)
      return '<li' + (player ? ' class="you"' : '') + ' style="--car:' + color + '"><b>' + (i + 1) + '</b><span class="name">' + name + '</span><span>' + (time === null ? 'No time' : i && best !== null ? '+' + (time - best).toFixed(2) : race.showTime(time)) + '</span></li>'
    }).join('')
  }
  return { root, update }
}
