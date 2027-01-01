import './touch-buttons.css'
import * as controls from '../../../controls/api.ts'
import type { State } from '../../../game/state.ts'
import * as games from '../../../games/api.ts'

/** The buttons for the thumbs on a phone. Their data-touch names are what the controls listen to. */
export function createTouchButtons() {
  const root = document.createElement('div')
  root.className = 'touch-buttons'
  root.innerHTML = '<button type="button" data-touch="menu" aria-label="Pause"></button><div class="steer" data-touch="steer"><i></i><u></u></div><div class="right"><b data-touch="item"></b><b data-touch="brake">Brake</b><b data-touch="gas">Gas</b></div>'
  const find = (name: string) => root.querySelector<HTMLElement>('[data-touch=' + name + ']')!
  const steer = find('steer'), item = find('item'), gas = find('gas'), brake = find('brake')
  function update(state: State) {
    const { touch } = state.controls, { pocket, duel, pit, racer } = state.players[0], boost = !!games.DUELS[state.series], held = Object.values(touch?.fingers ?? {})
    root.hidden = !touch || state.paused || !!state.briefing || !!state.qualifying && state.qualifying.board !== null
    if (!touch || root.hidden) return
    const driving = !state.watch && controls.using(state.controls, 0) === 'touch' && racer.finished === null
    steer.hidden = brake.hidden = !driving; gas.hidden = !driving || touch.ownGas
    item.hidden = !driving || !boost && !games.SERIES[state.series].boxes
    const name = boost ? 'Boost' : 'Use'
    if (item.textContent !== name) item.textContent = name
    item.dataset.ready = String(boost ? duel.charge > 0 && !pit.lane : !!pocket.holding)
    for (const button of [item, gas, brake]) button.dataset.held = String(held.includes(button.dataset.touch!))
    steer.style.setProperty('--steer', String(held.includes('steer') ? touch.steer : 0))
  }
  return { root, update }
}
