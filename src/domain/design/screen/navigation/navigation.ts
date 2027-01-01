import './navigation.css'
import type { State } from '../../../game/state.ts'
import * as map from '../../../map/api.ts'
import { PLAYER_COLORS } from '../player-panel/api.ts'

/** The map shows this many meters in front of you, and half of that behind you. */
const SEES = 190, SIZE = 300
/** The compass points at the way this many meters further on. */
const AIM = 55

/** A compass that points the way, and a map of everything near you, with your own direction always up. For races where you can get lost. */
export function createNavigation(track: map.Track, player: number) {
  const root = document.createElement('div')
  root.className = 'navigation'
  root.innerHTML = '<div class="compass"><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><g class="dial">' + ['N', 'E', 'S', 'W'].map((name, i) => '<text y="-31" transform="rotate(' + i * 90 + ')"' + (i ? '' : ' class="north"') + '>' + name + '</text>').join('') + '</g><path class="needle" d="M0-27 14 15 0 7-14 15Z"/></svg><div role="status"><strong></strong><span></span></div></div>'
    + '<canvas width="' + SIZE + '" height="' + SIZE + '" role="img" aria-label="Map of what is near you"></canvas>'
  const find = (selector: string) => root.querySelector(selector)!
  const compass = find('.compass') as HTMLElement, dial = find('.dial'), needle = find('.needle'), title = find('strong'), more = find('.compass span'), pen = (find('canvas') as HTMLCanvasElement).getContext('2d')!
  const text = (element: Element, value: string) => { if (element.textContent !== value) element.textContent = value }

  // Where to drive now: along the way or the shortcut, or back to it.
  function goal({ x, z }: { x: number, z: number }, along: number) {
    const short = (track.shortcuts ?? []).find(way => map.inShortcut(track, { x, z }) && Math.abs(map.onShortcut(way, { x, z }).offset) <= way.halfWidth + 2)
    return short ? map.placeOnShortcut(short, Math.min(short.length, map.onShortcut(short, { x, z }).along + AIM), 0) : map.placeAt(track, Math.min(along + AIM, track.finish ?? Infinity))
  }

  function draw({ players }: State) {
    const me = players[player].car, { index } = players[player].racer, sin = Math.sin(me.heading), cos = Math.cos(me.heading), scale = SIZE / (SEES * 1.5), middle = SIZE / 2, low = SIZE * 0.66
    const spot = (x: number, z: number): [number, number] => { const dx = x - me.x, dz = z - me.z; return [middle + (dz * sin - dx * cos) * scale, low - (dx * sin + dz * cos) * scale] }
    const line = (points: [number, number][], color: string, wide: number, dash: number[] = []) => { pen.strokeStyle = color; pen.lineWidth = wide; pen.setLineDash(dash); pen.beginPath(); points.forEach(([x, y], i) => i ? pen.lineTo(x, y) : pen.moveTo(x, y)); pen.stroke() }
    const dot = (x: number, z: number, size: number, color: string, edge = true) => { const [a, b] = spot(x, z); if (a < -9 || b < -9 || a > SIZE + 9 || b > SIZE + 9) return; pen.fillStyle = color; pen.beginPath(); pen.arc(a, b, size, 0, 7); pen.fill(); if (edge) { pen.strokeStyle = '#1f2740'; pen.lineWidth = 3; pen.setLineDash([]); pen.stroke() } }
    pen.fillStyle = '#efc27a'; pen.fillRect(0, 0, SIZE, SIZE)
    pen.lineCap = pen.lineJoin = 'round'
    for (const { x, z, radius } of track.solids ?? []) dot(x, z, Math.max(2, radius * scale), '#b98550', false)
    const last = Math.round((track.finish ?? track.length) / track.step), way: [number, number][] = []
    const here = index > last + 400 ? index - track.count : index             // On the grid, the start line is still ahead
    for (let i = Math.max(-40, here - 220); i <= Math.min(last, here + 330); i += 6) { const k = (i + track.count) % track.count; way.push(spot(track.x[k], track.z[k])) }
    const shorts = (track.shortcuts ?? []).map(short => [spot(short.x, short.z), spot(short.x + short.dx * short.length, short.z + short.dz * short.length)])
    for (const short of shorts) line(short, '#1f2740', 13)
    line(way, '#1f2740', track.halfWidth * 2 * scale + 7)
    for (const short of shorts) line(short, '#ffd21f', 8, [14, 12])
    line(way, '#fff8ec', track.halfWidth * 2 * scale)
    for (const { x, z } of track.rocks ?? []) dot(x, z, 5, '#c0392b', false)
    for (let part = 0; part * track.lap <= (track.finish ?? 0) + 1; part++) line([-1, 1].map(side => { const { x, z } = map.placeAt(track, part * track.lap, side * (track.halfWidth + 3)); return spot(x, z) }), '#2fae5b', 9)
    players.forEach(({ car }, i) => { if (i !== player) dot(car.x, car.z, 9, PLAYER_COLORS[i]) })
    pen.setLineDash([]); pen.fillStyle = PLAYER_COLORS[player]; pen.strokeStyle = '#1f2740'; pen.lineWidth = 4
    pen.beginPath(); pen.moveTo(middle, low - 19); pen.lineTo(middle + 13, low + 13); pen.lineTo(middle, low + 6); pen.lineTo(middle - 13, low + 13); pen.closePath(); pen.fill(); pen.stroke()
  }

  function update(state: State) {
    const { car, racer } = state.players[player], to = goal(car, racer.along), degrees = 180 / Math.PI
    const { offset } = map.locate(track, car.x, car.z, racer.index), away = Math.abs(offset) - track.halfWidth, lost = away > 4 && !map.inShortcut(track, car)
    // In this world a bigger angle is further to the left, and north is at half a turn
    dial.setAttribute('transform', 'rotate(' + (car.heading * degrees - 180).toFixed(1) + ')')
    needle.setAttribute('transform', 'rotate(' + ((car.heading - Math.atan2(to.x - car.x, to.z - car.z)) * degrees).toFixed(1) + ')')
    compass.dataset.lost = String(lost)
    const next = Math.min(racer.laps.length + 1, Math.round((track.finish ?? track.lap) / track.lap)), end = track.finish !== undefined && next * track.lap > track.finish - 1
    text(title, lost ? 'Back to the route' : end ? 'Finish' : 'Checkpoint ' + next)
    text(more, lost ? Math.round(away) + ' m away' : Math.max(0, Math.ceil((next * track.lap - racer.along) / 10) * 10) + ' m')
    draw(state)
  }
  return { root, update }
}
