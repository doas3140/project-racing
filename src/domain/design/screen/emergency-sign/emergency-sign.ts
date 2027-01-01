import './emergency-sign.css'
import type { State } from '../../../game/state.ts'
import * as games from '../../../games/api.ts'
import type { Track } from '../../../map/api.ts'

/** Tells a player what happened ahead, how far away it is, and which part of the road is free. Only in games with emergencies, in place of the weather. */
export function createEmergencySign(track: Track, name: games.SeriesName, player: number) {
  const emergencies = games.EMERGENCIES[name], root = document.createElement('div')
  root.className = 'emergency-sign'
  root.innerHTML = '<div class="clear">Track clear</div><div class="alarm" role="status"><b>!</b><div><strong></strong><span></span></div><i><u></u></i><em></em></div>'
  const find = (selector: string) => root.querySelector(selector) as HTMLElement
  const title = find('strong'), advice = find('span'), blocked = find('u'), meters = find('em')
  const text = (element: HTMLElement, value: string) => { if (element.textContent !== value) element.textContent = value }
  function update(state: State) {
    const now = emergencies?.sign(state.emergencies, player, state.players[player].racer.along, track)
    root.dataset.alarm = String(!!now); root.dataset.kind = now?.kind ?? ''
    if (!now) return
    const { meters: far } = now, share = (offset: number) => (offset / track.halfWidth + 1) * 50
    text(title, now.title); text(advice, now.advice); text(meters, far === null ? '' : far > 0 ? Math.ceil(far / 10) * 10 + ' m' : 'Now!')
    blocked.dataset.kind = now.kind; blocked.style.left = Math.max(0, share(now.left)) + '%'; blocked.style.right = Math.max(0, 100 - share(now.right)) + '%'
  }
  return { root, update }
}
