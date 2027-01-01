import './briefing.css'
import * as controls from '../../../controls/api.ts'
import type { State } from '../../../game/state.ts'
import * as games from '../../../games/api.ts'

const KEYS = [{ gas: 'W', stick: 'A D', brake: 'S', boost: 'Space' }, { gas: '↑', stick: '← →', brake: '↓', boost: 'Enter' }]
const PAD = { gas: 'RT', stick: 'Stick', brake: 'LT', boost: 'RB' }, TOUCH = { gas: null, stick: '◀ ▶', brake: 'Brake', boost: 'Boost' }
/** The names of the buttons that a player uses now. */
export const buttons = (state: State, player: number) => ({ keyboard: KEYS[player], controller: PAD, touch: TOUCH })[controls.using(state.controls, player)]

/** Before the start: what each button does on one player's half. The race waits until everybody is ready. */
export function createBriefing(player: number) {
  const root = document.createElement('div')
  root.className = 'briefing'
  let shown = ''
  function update(state: State) {
    const { briefing, series } = state, words = briefing && games.BRIEFING[series]?.[briefing.part]
    root.hidden = !briefing || !words || state.paused || !!state.computers[player]
    if (!briefing || !words || root.hidden) return
    const device = controls.using(state.controls, player), names = buttons(state, player), ready = briefing.ready[player], now = JSON.stringify([briefing, names])
    if (now === shown) return
    shown = now
    const row = (name: string | null, text: string | null) => text === null || name === null ? '' : '<li><kbd>' + name + '</kbd><span>' + text + '</span></li>'
    root.innerHTML = '<div data-touch="ready"><h2>' + words.title + '</h2><p>' + words.does + (device === 'touch' ? ' It goes without a gas button.' : '') + '</p><ul>' + row(names.gas, words.gas) + row(names.stick, words.stick) + row(names.brake, words.brake) + row(names.boost, words.boost) + '</ul>'
      + (words.steps.length ? '<ol>' + words.steps.map(step => '<li>' + step + '</li>').join('') + '</ol>' : '')
      + '<footer data-ready="' + ready + '">' + (ready ? 'Ready! Waiting for the other player' : device === 'touch' ? '<kbd>Tap here</kbd> when you are ready' : 'Press <kbd>' + (device === 'keyboard' ? names.boost : 'A') + '</kbd> when you are ready') + '</footer></div>'
  }
  return { root, update }
}
