import './mini-map.css'
import type { State } from '../../../game/state.ts'
import type { Track } from '../../../map/api.ts'
import { PLAYER_COLORS } from '../player-panel/api.ts'

/** The whole track from above, with all cars on it. Your own car is the bigger dot. */
export function createMiniMap(track: Track, player: number) {
  const shownPoints = track.finish ? Math.round(track.finish / track.step) : track.count, xs = track.x.slice(0, shownPoints), zs = track.z.slice(0, shownPoints), left = Math.min(...xs), top = Math.min(...zs), wide = Math.max(...xs) - left, high = Math.max(...zs) - top
  const scale = 100 / Math.max(wide, high), at = (x: number, z: number) => [50 + (x - left - wide / 2) * scale, 50 + (z - top - high / 2) * scale]
  const show = (x: number, z: number) => at(x, z).map(value => value.toFixed(1)).join(' ')
  const root = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  root.classList.add('mini-map')
  root.setAttribute('viewBox', '-8 -8 116 116')
  root.setAttribute('role', 'img')
  root.setAttribute('aria-label', 'Map of the track')
  const way = 'M' + Array.from({ length: Math.floor(shownPoints / 8) }, (_, i) => show(xs[i * 8], zs[i * 8])).join('L') + (track.finish ? '' : 'Z')
  const side = 5 / scale, sx = -track.dz[0] * side, sz = track.dx[0] * side
  root.innerHTML = '<path class="edge" d="' + way + '"/><path class="way" d="' + way + '"/><path class="line" d="M' + show(xs[0] - sx, zs[0] - sz) + 'L' + show(xs[0] + sx, zs[0] + sz) + '"/>'
    + '<g></g><g class="warning" visibility="hidden"><path d="M0-11 11 8H-11Z"/><path d="M0-4V2M0 5v.1"/></g>' + [1 - player, player].map(who => '<circle r="' + (who === player ? 7 : 5) + '" fill="' + PLAYER_COLORS[who] + '"/>').join('')
  const [other, own] = root.querySelectorAll<SVGCircleElement>(':scope > circle'), rivals = root.querySelector('g')!, warning = root.querySelector('.warning')!
  function update({ players, traffic: cars, field, rivals: toys, qualifying, emergencies: { now, paceCar } }: State) {
    const spot = now ? now.along + now.length / 2 : paceCar?.along
    warning.setAttribute('visibility', spot === undefined ? 'hidden' : 'visible')
    if (spot !== undefined) { const i = Math.floor(spot / track.step) % track.count; warning.setAttribute('transform', 'translate(' + show(track.x[i], track.z[i]) + ')') }
    const traffic = [...cars, ...(qualifying ? [] : field), ...toys]
    if (rivals.childElementCount !== traffic.length) rivals.innerHTML = '<circle class="rival" r="3"/>'.repeat(traffic.length)
    traffic.forEach(({ car }, i) => rivals.children[i].setAttribute('transform', 'translate(' + show(car.x, car.z) + ')'))
    own.setAttribute('transform', 'translate(' + show(players[player].car.x, players[player].car.z) + ')')
    other.setAttribute('transform', 'translate(' + show(players[1 - player].car.x, players[1 - player].car.z) + ')')
  }
  return { root, update }
}
