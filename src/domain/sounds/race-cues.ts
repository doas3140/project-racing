import type { State } from '../game/api.ts'
import * as games from '../games/api.ts'
import type { Track } from '../map/api.ts'
import { STAND_SECONDS } from '../race/pit-stop/api.ts'

type Side = { burst: boolean, gun: number, flapAt: number, tickAt: number }
type Heard = { sides: Side[], green: number | null | undefined, overtime: number, stages: number, crashed: number | null, crashAt: number }
export type Cue = { sound: 'bang' | 'flap' | 'gun' | 'go' | 'tick' | 'crash' | 'oh' | 'green' | 'cheer' | 'first' | 'second' | 'overtime', player?: number, level?: number, rate?: number }

export const flapPeriod = (speed: number) => Math.max(0.13, 5 / Math.abs(speed))
export const tickPeriod = (nerves: number) => 0.12 + 0.95 * (1 - nerves) ** 2

export function proximity(from: number, along: number, length: number) {
  const meters = Math.abs(from - along) % length
  return 0.12 + 0.88 / (1 + (Math.min(meters, length - meters) / 85) ** 2)
}

function carSounds(state: State, track: Track, player: number, before: Side | undefined, cues: Cue[]): Side {
  const { series, emergencies, seconds } = state, { car, pit, racer } = state.players[player]
  const wear = games.TIRE_WEAR[series], burst = !!wear?.isBurst(car)
  const gun = wear && pit.lane?.step === 'standing' ? Math.ceil(4 * pit.changing / STAND_SECONDS) : 0
  const nerves = emergencies.pileUp.nerves[player]
  // Use the same warning as the driver sees.
  const nervous = nerves > 0 && games.EMERGENCIES[series]?.sign(emergencies, player, racer.along, track)?.kind === 'nervous'
  let flapAt = before?.flapAt ?? seconds, tickAt = before?.tickAt ?? seconds
  if (before) {
    if (burst && !before.burst) cues.push({ sound: 'bang', player })
    if (gun && gun !== before.gun) cues.push({ sound: 'gun', player, rate: 1 + gun * 0.025 })
    if (before.gun && !pit.changing) cues.push({ sound: 'go', player })
    if (burst && before.burst && !car.wrecked && car.air <= 0.12 && seconds - flapAt >= flapPeriod(car.speed)) {
      cues.push({ sound: 'flap', player })
      flapAt = seconds
    }
    if (nervous && seconds - tickAt >= tickPeriod(nerves)) {
      cues.push({ sound: 'tick', player })
      tickAt = seconds
    }
  }
  return { burst, gun, flapAt: before?.burst && burst ? flapAt : seconds, tickAt: nervous ? tickAt : seconds }
}

// Only remember what we heard. The first frame after a break sets the starting point.
export function raceCues(state: State, track: Track, before?: Heard) {
  const { emergencies, players, seconds, series } = state, { pileUp, paceCar, overtime } = emergencies
  const cues: Cue[] = []
  const listeners = state.controls.alone && !state.watch ? players.slice(0, 1) : players
  const sides = listeners.map((_, i) => carSounds(state, track, i, before?.sides[i], cues))
  const over = games.STAGES[series]?.over(players.map(p => p.racer), games.laps(series, state.totalLaps)) ?? []
  const green = paceCar?.green
  let crashed = pileUp.seconds === null ? null : pileUp.crashed, crashAt = seconds
  if (before && games.EMERGENCIES[series]) {
    if (before.green === null && typeof green === 'number') cues.push({ sound: 'green' }, { sound: 'cheer' })
    if (!before.overtime && overtime > 0) cues.push({ sound: 'overtime' })
    if (crashed !== null) {
      const start = before.crashed === null
      // Several cars can hit in the same tenth of a second.
      if (before.crashed === null || (crashed > before.crashed && seconds - before.crashAt >= 0.1)) {
        const levels = listeners.map(({ racer }) => proximity(racer.along, pileUp.along, track.length))
        if (start) cues.push({ sound: 'oh', level: Math.max(...levels) })
        levels.forEach((level, player) => cues.push({ sound: 'crash', player, level, rate: 0.9 + (pileUp.crashed % 4) * 0.07 }))
      } else {
        crashed = before.crashed
        crashAt = before.crashAt
      }
    }
  }
  if (before && over.length > before.stages) {
    const winner = over.at(-1)!.winner
    listeners.forEach((_, player) => cues.push({ sound: winner === player ? 'first' : 'second', player }))
  }
  return { cues, heard: { sides, green, overtime, stages: over.length, crashed, crashAt } }
}
