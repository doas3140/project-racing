import './results.css'
import * as drivers from '../../../driver/api.ts'
import * as buttons from '../../../game/buttons.ts'
import { racers as everyRacer, type State } from '../../../game/state.ts'
import * as race from '../../../race/api.ts'
import * as championship from '../../../race/championship/api.ts'
import * as podium from '../../../race/podium/api.ts'
import * as games from '../../../games/api.ts'
import * as menu from '../menu/api.ts'
import { PLAYER_COLORS } from '../player-panel/api.ts'

const label = (now: championship.Championship) => championship.isOver(now) ? 'Final points' : 'Points after race ' + (now.round + 1) + ' of ' + championship.RACES

/** Every lap of both players next to each other. The fastest lap of the race is marked. */
/** More laps than this are shown in two columns next to each other. */
const ONE_COLUMN = 10

export function createResults() {
  const root = document.createElement('div')
  root.className = 'dialog results'
  root.innerHTML = '<div><h2></h2><p></p><table><thead></thead><tbody></tbody></table><div class="points"></div><footer>' + menu.button('play', 'Race again', 'play') + menu.button('next', 'Next race', 'play') + menu.button('championship', 'New championship', 'play') + menu.button('openMenu', 'Back to menu') + '</footer>' + menu.HINT + '</div>'
  let shown = ''
  const points = root.querySelector<HTMLElement>('.points')!, onward = [...root.querySelectorAll<HTMLElement>('button.play')]
  function update(state: State) {
    const { players, totalLaps, series: name, championship: cup } = state
    const planned = games.laps(name, totalLaps), laps = games.raceLaps(state), word = games.lapWord(name)
    const now = JSON.stringify([name, players.map(p => [p.driver, p.racer.laps]), cup, innerWidth, innerHeight])
    if (now === shown) return
    shown = now
    const [first, second] = race.order(players.map(p => p.racer)), winner = players[first], bests = everyRacer(state).map(racer => race.bestLap(racer) ?? Infinity), fastest = Math.min(...bests), by = bests.indexOf(fastest)
    const everybody = race.order(everyRacer(state)), places = players.map((_, i) => everybody.indexOf(i) + 1), count = everybody.length
    const gap = places[first] === 1 && places[second] === 2 && winner.racer.finished !== null && players[second].racer.finished !== null ? players[second].racer.finished! - winner.racer.finished : null
    root.querySelector('h2')!.textContent = podium.top(state).final ? drivers.NAMES[players[podium.top(state).player].driver] + ' is the champion!' : places[first] > 1 ? drivers.NAMES[winner.driver] + ' is number ' + places[first] + ' of ' + count + '!' : drivers.NAMES[winner.driver] + ' wins!'
    root.querySelector('p')!.textContent = (gap === null ? '' : 'By ' + gap.toFixed(2) + ' seconds. ') + (Number.isFinite(fastest) ? 'Fastest ' + word.toLowerCase() + ': ' + (players[by] ? drivers.NAMES[players[by].driver] : 'car ' + (by - players.length + 1)) + ', ' + race.showTime(fastest) : '')
    const way = buttons.onward(state)
    for (const button of onward) button.hidden = button.dataset.press !== way
    const stages = games.STAGES[name], racers = players.map(p => p.racer)
    points.hidden = !cup && !stages
    if (!cup && stages) {
      const more = stages.points(racers, planned)
      points.innerHTML = '<h3>' + games.SERIES[name].title + ' points</h3>' + championship.racePoints(racers).map(({ place, fastestLap }, i) => '<span style="--player:' + PLAYER_COLORS[i] + '"><b>' + (place + more[i] + fastestLap) + '</b> ' + drivers.NAMES[players[i].driver] + ' <small class="parts">Race ' + place + ', stages ' + more[i] + (fastestLap ? ', fastest lap ' + fastestLap : '') + '</small></span>').join('')
    }
    if (cup) points.innerHTML = '<h3>' + label(cup) + '</h3>' + players.map((p, i) => '<span style="--player:' + PLAYER_COLORS[i] + '"><b>' + cup.points[i] + '</b> ' + drivers.NAMES[p.driver] + ' <small>+' + cup.added[i] + '</small></span>').join('') + (cup.round === championship.RACES - 2 ? '<p>The last race counts double!</p>' : '')
    // A race with many laps gets two columns
    const columns = laps > ONE_COLUMN ? 2 : 1, rows = Math.ceil(laps / columns), line = (cells: (column: number) => string) => '<tr>' + Array.from({ length: columns }, (_, column) => cells(column)).join('') + '</tr>'
    root.querySelector('thead')!.innerHTML = line(() => '<th></th>' + players.map((p, i) => '<th><div class="face">' + drivers.face(p.driver, PLAYER_COLORS[i]) + '</div>' + drivers.NAMES[p.driver] + '</th>').join(''))
    root.querySelector('tbody')!.innerHTML = Array.from({ length: rows }, (_, row) => line(column => {
      const lap = row + column * rows
      return lap >= laps ? '<td></td>'.repeat(3) : '<th>' + word + ' ' + (lap + 1) + '</th>' + players.map(p => '<td' + (p.racer.laps[lap] === fastest ? ' class="best"' : '') + '>' + race.showTime(p.racer.laps[lap] ?? null) + '</td>').join('')
    })).join('')
      + '<tr class="total">' + '<td></td>'.repeat((columns - 1) * 3) + '<th>Total</th>' + players.map(p => '<td>' + race.showTime(p.racer.finished) + '</td>').join('') + '</tr>'
      + (count > players.length ? '<tr class="total">' + '<td></td>'.repeat((columns - 1) * 3) + '<th>Place</th>' + places.map(place => '<td>' + place + ' of ' + count + '</td>').join('') + '</tr>' : '')
    // The buttons must always be on the screen, so a card that is too high gets smaller
    const card = root.firstElementChild as HTMLElement
    card.style.zoom = '1'
    const high = card.offsetHeight
    if (high === 0) shown = ''                                                 // Not on the screen yet, so look again
    else card.style.zoom = String(Math.min(1, innerHeight * 0.96 / high))
  }
  return { root, update }
}
