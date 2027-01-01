import './duel-panel.css'
import type { State } from '../../../game/state.ts'
import { racers } from '../../../game/state.ts'
import * as games from '../../../games/api.ts'
import type * as map from '../../../map/api.ts'
import * as race from '../../../race/api.ts'

/** The new place stays on the screen for this many seconds. */
const CHEER_SECONDS = 1.9
const BUTTONS = ['Space', 'Enter']

/** What a player needs for overtaking: the charge, and which side is free. For races where the car drives itself. */
export function createDuelPanel(track: map.Track, player: number) {
  const root = document.createElement('div')
  root.className = 'duel-panel'
  root.innerHTML = '<div class="cheer" role="status"><strong></strong><span></span></div><div class="duel"><b class="side left"></b><div class="middle"><span class="hint"></span><div class="charge"><i></i><u></u></div></div><b class="side right"></b></div>'
  const find = (selector: string) => root.querySelector(selector) as HTMLElement
  const cheer = find('.cheer'), place = find('.cheer strong'), streak = find('.cheer span'), duel = find('.duel'), hint = find('.hint'), sides = [find('.left'), find('.right')]
  const text = (element: Element, value: string) => { if (element.textContent !== value) element.textContent = value }
  function update(state: State) {
    const duels = games.DUELS[state.series], { racer, pit, car, duel: now } = state.players[player], { qualifying } = state
    root.hidden = !duels || racer.finished !== null || state.phase !== 'race'
    if (!duels || root.hidden) return
    const passed = now.passed !== null && now.passed < CHEER_SECONDS && !qualifying
    cheer.dataset.on = String(passed)
    if (passed) { text(place, 'P' + (race.order(racers(state)).indexOf(player) + 1) + '!'); text(streak, now.streak > 1 ? now.streak + ' in a row!' : 'Overtake!') }
    duel.hidden = !!pit.lane || car.wrecked > 0 || !!state.computers[player]
    if (duel.hidden) return
    const button = state.controls.seats[player] === null ? BUTTONS[player] : 'RB', ready = now.charge >= duels.READY
    const { next, left, right, attack } = qualifying ? { next: null, left: false, right: false, attack: 0 } : duels.look([...state.players, ...state.field], player, track)
    root.dataset.now = now.boosting ? 'boost' : ready && next ? 'ready' : next ? 'tow' : attack ? 'attack' : ''
    root.style.setProperty('--charge', Math.round(now.charge * 100) + '%'); root.style.setProperty('--ready', duels.READY * 100 + '%')
    sides.forEach((side, i) => { side.dataset.now = !next ? attack === (i ? 1 : -1) ? 'attack' : '' : (i ? right : left) ? 'free' : 'closed' })
    text(hint, now.boosting ? 'Boost!' : qualifying ? now.charge > 0 ? button + ': boost' : 'No boost left' : next ? ready ? 'Pull out!' : 'Stay close to charge' : attack ? 'Block ' + (attack < 0 ? 'left!' : 'right!') : ready ? button + ': boost' : race.order(racers(state))[0] === player ? 'You lead!' : 'Catch the next car')
  }
  return { root, update }
}
