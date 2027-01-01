import './duel-panel.css'
import { buttons } from '../briefing/api.ts'
import * as controls from '../../../controls/api.ts'
import type { State } from '../../../game/state.ts'
import { racers } from '../../../game/state.ts'
import * as games from '../../../games/api.ts'
import type * as map from '../../../map/api.ts'
import * as race from '../../../race/api.ts'

/** The new place stays on the screen for this many seconds. */
const CHEER_SECONDS = 1.9

/** What a player needs for overtaking: the charge, and which side is free. For races where the car drives itself. */
export function createDuelPanel(track: map.Track, player: number) {
  const root = document.createElement('div')
  root.className = 'duel-panel'
  root.innerHTML = '<div class="cheer" role="status"><strong></strong><span></span></div><div class="duel"><b class="side left"></b><div class="middle"><div class="tip"><kbd></kbd><span class="hint"></span></div><div class="charge"><i></i><u></u></div></div><b class="side right"></b></div>'
  const find = (selector: string) => root.querySelector(selector) as HTMLElement
  const cheer = find('.cheer'), place = find('.cheer strong'), streak = find('.cheer span'), duel = find('.duel'), hint = find('.hint'), press = find('.tip kbd'), sides = [find('.left'), find('.right')]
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
    const names = buttons(state, player), ready = now.charge >= duels.READY, { gas } = controls.pedals(state.controls, player)
    const { next, behind, toNext, left, right, attack } = qualifying ? { next: null, behind: false, toNext: 0, left: false, right: false, attack: 0 } : duels.look([...state.players, ...state.field], player, track)
    // One thing to do at a time. go: where the stick should go, press: the button
    const say = (now: string, text: string, press = '', go = 0) => ({ now, text, press, go })
    const free = left ? -1 : right ? 1 : 0
    const tip = gas < 0.1 && (!qualifying || qualifying.board === null) ? names.gas ? say('stop', 'Hold to go', names.gas) : say('stop', 'Braking')
      : pit.near && !qualifying ? say('tow', 'Pit stop: keep right', '', 1)
      : now.boosting ? say('boost', next && behind ? free ? 'Go past!' : 'Both sides are closed' : 'Boost!', '', next && behind ? free : 0)
      : qualifying ? now.charge > 0 ? say('', 'Boost on a straight', names.boost) : say('', 'No boost left')
      : next && !behind ? say('tow', 'Get behind this car', '', toNext)
      : next ? ready ? free ? say('ready', 'Boost!', names.boost) : say('tow', 'Wait for a free side') : say('tow', 'Stay behind: boost fills')
      : attack ? say('attack', 'Block them!', '', attack)
      : ready ? say('', 'Boost to go faster', names.boost) : say('', race.order(racers(state))[0] === player ? 'You lead!' : 'Catch the next car')
    root.dataset.now = tip.now
    root.style.setProperty('--charge', Math.round(now.charge * 100) + '%'); root.style.setProperty('--ready', duels.READY * 100 + '%')
    sides.forEach((side, i) => { side.dataset.now = tip.go === (i ? 1 : -1) ? 'go' : !next || !behind ? '' : (i ? right : left) ? 'free' : 'closed' })
    text(press, tip.press); press.hidden = !tip.press; text(hint, tip.text)
  }
  return { root, update }
}
