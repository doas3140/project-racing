import type { State } from '../game/api.ts'
import * as games from '../games/api.ts'
import type { Track } from '../map/api.ts'
import { hiss, noise, ramp, volume } from './audio.ts'
import * as fireworks from '../race/podium/fireworks/api.ts'
import { tone } from './effects.ts'
import { engine } from './engine.ts'
import { formulaCues, nearby } from './formula-cues.ts'
import { countdownCue } from './mix.ts'
import { playerSounds } from './player.ts'
import { raceCues, type Cue } from './race-cues.ts'
import { formulaEffects, raceEffects } from './race-effects.ts'

export function createSounds() {
  let context: AudioContext | undefined
  try {
    context = new AudioContext()
    return listen(context)
  } catch {
    void context?.close().catch(() => {})
    return { update(_state: State) {}, dispose() {} }
  }
}

function listen(context: AudioContext) {
  const compressor = context.createDynamicsCompressor()
  compressor.connect(context.destination)
  const master = volume(context, compressor)
  const white = noise(context), fire = noise(context, true)
  const players = [-1, 1].map(side => playerSounds(context, master, white, fire, side))
  const rain = hiss(context, master, white, 3400), wind = hiss(context, master, white, 240)
  const party = volume(context, compressor)                                  // Everything else is quiet after a race
  party.gain.value = 1
  let partySeconds: number | null = null
  let previous: number | undefined, audible = false, warned = 0
  let buttons: string[] = []
  let effects: ReturnType<typeof raceEffects> | undefined
  let formula: ReturnType<typeof formulaEffects> | undefined
  const rivals = players.map(() => [] as ReturnType<typeof engine>[])
  let duels: ReturnType<typeof formulaCues>['heard'] | undefined
  let track: Track | undefined
  let heard: ReturnType<typeof raceCues>['heard'] | undefined

  function resume() {
    if (context.state === 'suspended') void context.resume().catch(() => {})
  }

  function mute() {
    effects?.stop()
    formula?.stop()
    if (audible) for (const side of rivals) for (const drive of side) drive(undefined, context.currentTime)
    heard = undefined
    duels = undefined
    if (audible) ramp(master.gain, 0, context.currentTime, 0.006)
    audible = false
  }

  // A little melody for the winner, and then the booms of the fireworks.
  function celebrate(on: boolean) {
    if (!on || context.state !== 'running' || document.hidden) { partySeconds = null; return }
    const now = performance.now() / 1000, time = context.currentTime
    if (partySeconds === null) [523, 659, 784, 1047].forEach((hz, i) => tone(context, party, time + i * 0.14, hz, i === 3 ? 0.9 : 0.22, 0.2))
    else if (fireworks.bangs(partySeconds, now)) { tone(context, party, time, 120, 0.55, 0.3, 38); tone(context, party, time + 0.05, 1900, 0.25, 0.02, 700) }
    partySeconds = now
  }

  function update(state: State) {
    if (context.state === 'suspended') {
      const down = Object.entries(state.controls.down).flatMap(([pad, keys]) => keys.map(key => pad + ':' + key))
      if (down.some(key => !buttons.includes(key))) resume()
      buttons = down
    }
    const waits = state.paused || !!state.controls.touch?.upright
    celebrate(state.phase === 'results')
    const count = state.phase === 'countdown' && !state.briefing ? Math.ceil(state.countdown) : 0
    if (context.state !== 'running' || document.hidden || waits || state.phase === 'menu' || state.phase === 'results') {
      if (state.phase === 'menu' || state.phase === 'results') previous = undefined
      else if (document.hidden || waits) previous = count
      mute()
      return
    }

    const time = context.currentTime, weather = state.conditions.weather
    if (!audible) ramp(master.gain, 1, time, 0.012)
    ramp(rain.gain, weather.rain * 0.00085, time, 0.3)
    ramp(wind.gain, weather.wind * 0.002, time, 0.3)
    ramp(wind.frequency, 170 + weather.wind * 3, time, 0.3)

    const cue = countdownCue(previous, count)
    if (cue && (audible || count > 0)) tone(context, master, time, cue, count ? 0.32 : 0.65, 0.18)
    const alone = state.controls.alone && !state.watch
    let cues: Cue[] | undefined
    if (games.EMERGENCIES[state.series]) {
      track ??= games.MAPS[games.SERIES[state.series].map].create()
      effects ??= raceEffects(context, white)
      const frame = raceCues(state, track, heard)
      heard = frame.heard
      cues = frame.cues
      for (const cue of cues) {
        effects.play(cue, cue.player === undefined ? master : players[cue.player].pan, time)
      }
    } else heard = undefined
    if (games.DUELS[state.series]) {
      const frame = formulaCues(state, duels)
      duels = frame.heard
      formula ??= formulaEffects(context, white)
      for (const cue of frame.cues) formula.play(cue, players[cue.player].pan, time)
    } else duels = undefined
    players.forEach((play, i) => {
      const bang = cues?.some(cue => cue.sound === 'bang' && cue.player === i)
      play.update(state.players[i], time, audible, alone, !!bang, !!state.qualifying)
      if (!duels || (alone && i)) return
      const close = nearby(state, i)
      while (rivals[i].length < close.length) rivals[i].push(engine(context, play.pan, rivals[i].length ? 17 : -17))
      rivals[i].forEach((drive, j) => {
        const next = close[j]
        drive(next?.car, time, next ? 0.35 * (1 - next.meters / 60) ** 2 : 0)
      })
    })
    const warnings = state.emergencies.stages.filter((stage, i) => stage === 'warned' && !(alone && i)).length + (state.emergencies.paceCar?.green === null ? 3 : 0)
    if (audible && warnings > warned) [880, 660, 880, 660].forEach((hz, i) => tone(context, master, time + i * 0.13, hz, 0.12, 0.2))
    warned = warnings
    audible = true
    previous = count
  }

  // Hidden tabs can stop receiving animation frames before the next update.
  document.addEventListener('visibilitychange', mute)
  window.addEventListener('pointerdown', resume)
  window.addEventListener('keydown', resume)

  function dispose() {
    document.removeEventListener('visibilitychange', mute)
    window.removeEventListener('pointerdown', resume)
    window.removeEventListener('keydown', resume)
    mute()
    setTimeout(() => void context.close().catch(() => {}), 70)
  }

  return { update, dispose }
}
