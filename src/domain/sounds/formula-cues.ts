import type { State } from '../game/api.ts'
import * as games from '../games/api.ts'

type Side = { full: boolean, boosting: boolean, passed: number | null, streak: number, done: boolean, behind: number[], lowAt: number, boostAt: number }
type Heard = { sides: Side[], seconds: number, qualifying: boolean }
export type FormulaCue = { player: number, sound: 'full' | 'boost' | 'empty' | 'pass' | 'lost' | 'lap', rate?: number }

// A car joining from the pits was never behind us on the road.
function behind(state: State, player: number) {
  const me = state.players[player]
  if (me.pit.lane || me.car.wrecked || me.racer.finished !== null) return []
  return [...state.players, ...state.field].flatMap(({ racer, pit, car }, i) =>
    i !== player && !pit.lane && !car.wrecked && racer.finished === null && racer.along <= me.racer.along ? [i] : [])
}

export function formulaCues(state: State, before?: Heard) {
  const { players, seconds, qualifying } = state, cues: FormulaCue[] = []
  const listeners = state.controls.alone && !state.watch ? players.slice(0, 1) : players
  const same = before && before.qualifying === !!qualifying && before.seconds <= seconds
  const sides = listeners.map(({ duel, racer, pit, car }, player) => {
    const last = same ? before.sides[player] : undefined
    const { boosting, passed, streak, inFront } = duel, full = duel.charge === 1
    const done = qualifying ? qualifying.times[player] !== null || qualifying.board !== null : racer.finished !== null
    let lowAt = last?.lowAt ?? -Infinity, boostAt = last?.boostAt ?? -Infinity
    if (last && games.DUELS[state.series] && !last.done) {
      if (qualifying && done) cues.push({ player, sound: 'lap' })
      else if (!done && !pit.lane && !car.wrecked) {
        if (full && !last.full) cues.push({ player, sound: 'full' })
        // A computer can tap on every step of a straight.
        if (boosting && !last.boosting && (!state.computers[player] || seconds - boostAt > 0.5)) cues.push({ player, sound: 'boost' })
        if (last.boosting && !boosting && !duel.charge) cues.push({ player, sound: 'empty' })
        if (!qualifying && passed !== null && (passed < (last.passed ?? Infinity) || streak > last.streak)) {
          cues.push({ player, sound: 'pass', rate: 1 + (streak - 1) / (streak + 5) })
        }
        if (!qualifying && seconds - lowAt >= 2 && inFront.some(i => last.behind.includes(i))) {
          cues.push({ player, sound: 'lost' })
          lowAt = seconds
        }
      }
    }
    if (boosting) boostAt = seconds
    return { full, boosting, passed, streak, done, behind: qualifying ? [] : behind(state, player), lowAt, boostAt }
  })
  return { cues, heard: { sides, seconds, qualifying: !!qualifying } }
}

// Only the closest two running engines in earshot.
export function nearby({ field, players }: State, player: number) {
  const from = players[player].car
  return field.map(({ car }) => ({ car, meters: Math.hypot(car.x - from.x, car.z - from.z) }))
    .filter(({ car, meters }) => !car.wrecked && meters < 60)
    .sort((a, b) => a.meters - b.meters).slice(0, 2)
}
