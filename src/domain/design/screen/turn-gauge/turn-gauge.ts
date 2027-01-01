import './turn-gauge.css'
import type { State } from '../../../game/state.ts'
import * as games from '../../../games/api.ts'
import type * as map from '../../../map/api.ts'

/** The needle is at the end of the scale when the car is this share faster or slower than perfect. */
const SCALE = 0.25

/** Shows how fast a player should be in the next turn, and how close they are. For races where the car steers itself. */
export function createTurnGauge(track: map.Track, player: number) {
  const root = document.createElement('div')
  root.className = 'turn-gauge'
  root.innerHTML = '<div class="title"><span></span><b></b></div><div class="scale"><i></i></div><div class="hint" role="status"></div>'
  const title = root.querySelector('.title span')!, goal = root.querySelector('.title b')!, hint = root.querySelector('.hint')!
  const text = (element: Element, value: string) => { if (element.textContent !== value) element.textContent = value }
  function update(state: State) {
    const lanes = games.LANE_STEERING[state.series], emergencies = games.EMERGENCIES[state.series], { car, racer, pit, steering } = state.players[player], { now } = state.emergencies
    root.hidden = !lanes || !!state.computers[player] || !!pit.lane || racer.finished !== null || !!games.TIRE_WEAR[state.series]?.isBurst(car)
    if (!lanes || root.hidden) return
    // Before water on the road, the perfect speed is already lower
    const road = emergencies && now ? emergencies.roadAhead(now, racer.along, pit.plan === 'careful', state.conditions.road, track) : state.conditions.road
    const { perfect, off, good, wide, cheer } = lanes.look(steering, car, racer.along, road, track)
    root.dataset.now = cheer ? 'cheer' : off === null ? 'straight' : good ? 'good' : off > 0 ? 'fast' : 'slow'
    text(title, perfect === null ? 'Straight' : 'Turn'); text(goal, perfect === null ? 'full gas' : Math.round(perfect * 3.6) + ' km/h')
    root.style.setProperty('--needle', (off === null ? 50 : 50 + Math.max(-1, Math.min(1, off / SCALE)) * 47) + '%')
    text(hint, cheer ? 'Perfect turn! Boost' : off === null ? '' : good ? 'Perfect' : off > 0 ? wide ? 'Too fast, you go wide' : 'Too fast' : 'More gas')
  }
  return { root, update }
}
