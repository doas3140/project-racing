import './results.css'
import * as drivers from '../../../driver/api.ts'
import * as buttons from '../../../game/buttons.ts'
import type { State } from '../../../game/state.ts'
import * as race from '../../../race/api.ts'
import * as championship from '../../../race/championship/api.ts'
import * as podium from '../../../race/podium/api.ts'
import * as games from '../../../games/api.ts'
import * as menu from '../menu/api.ts'
import { PLAYER_COLORS } from '../player-panel/api.ts'

const label = (now: championship.Championship) => championship.isOver(now) ? 'Final points' : 'Points after race ' + (now.round + 1) + ' of ' + championship.RACES

/** Every lap of both players next to each other. The fastest lap of the race is marked. */
export function createResults() {
  const root = document.createElement('div')
  root.className = 'dialog results'
  root.innerHTML = '<div><h2></h2><p></p><table><thead></thead><tbody></tbody></table><div class="points"></div><footer>' + menu.button('play', 'Race again', 'play') + menu.button('next', 'Next race', 'play') + menu.button('championship', 'New championship', 'play') + menu.button('openMenu', 'Back to menu') + '</footer>' + menu.HINT + '</div>'
  let shown = ''
  const points = root.querySelector<HTMLElement>('.points')!, onward = [...root.querySelectorAll<HTMLElement>('button.play')]
  function update(state: State) {
    const { players, totalLaps, series: name, championship: cup } = state
    const laps = games.laps(name, totalLaps), word = games.lapWord(name)
    const now = JSON.stringify([name, players.map(p => [p.driver, p.racer.laps]), cup])
    if (now === shown) return
    shown = now
    const [first, second] = race.order(players.map(p => p.racer)), winner = players[first], fastest = Math.min(...players.map(p => race.bestLap(p.racer) ?? Infinity))
    const gap = winner.racer.finished !== null && players[second].racer.finished !== null ? players[second].racer.finished! - winner.racer.finished : null
    root.querySelector('h2')!.textContent = podium.top(state).final ? drivers.NAMES[players[podium.top(state).player].driver] + ' is the champion!' : drivers.NAMES[winner.driver] + ' wins!'
    root.querySelector('p')!.textContent = (gap === null ? '' : 'By ' + gap.toFixed(2) + ' seconds. ') + (Number.isFinite(fastest) ? 'Fastest ' + word.toLowerCase() + ': ' + drivers.NAMES[players.find(p => race.bestLap(p.racer) === fastest)!.driver] + ', ' + race.showTime(fastest) : '')
    const way = buttons.onward(state)
    for (const button of onward) button.hidden = button.dataset.press !== way
    points.hidden = !cup
    if (cup) points.innerHTML = '<h3>' + label(cup) + '</h3>' + players.map((p, i) => '<span style="--player:' + PLAYER_COLORS[i] + '"><b>' + cup.points[i] + '</b> ' + drivers.NAMES[p.driver] + ' <small>+' + cup.added[i] + '</small></span>').join('') + (cup.round === championship.RACES - 2 ? '<p>The last race counts double!</p>' : '')
    root.querySelector('thead')!.innerHTML = '<tr><th></th>' + players.map((p, i) => '<th><div class="face">' + drivers.face(p.driver, PLAYER_COLORS[i]) + '</div>' + drivers.NAMES[p.driver] + '</th>').join('') + '</tr>'
    root.querySelector('tbody')!.innerHTML = Array.from({ length: laps }, (_, lap) => '<tr><th>' + word + ' ' + (lap + 1) + '</th>' + players.map(p => '<td' + (p.racer.laps[lap] === fastest ? ' class="best"' : '') + '>' + race.showTime(p.racer.laps[lap] ?? null) + '</td>').join('') + '</tr>').join('')
      + '<tr class="total"><th>Total</th>' + players.map(p => '<td>' + race.showTime(p.racer.finished) + '</td>').join('') + '</tr>'
  }
  return { root, update }
}
