import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../game/api.ts'
import * as games from '../games/api.ts'
import { formulaCues, nearby } from './formula-cues.ts'
import { formulaEffects } from './race-effects.ts'

const track = games.MAPS.circuit.create()

test('all six clips have a signal, headroom and quiet ends', () => {
  const buffers: Float32Array[] = []
  const context = {
    createBuffer(_: number, length: number) {
      const samples = new Float32Array(length)
      buffers.push(samples)
      return { getChannelData: () => samples }
    },
  }
  const noise = Float32Array.from({ length: 24000 }, (_, i) => Math.sin(i * i))
  formulaEffects(context as unknown as AudioContext, { getChannelData: () => noise } as unknown as AudioBuffer)
  assert.equal(buffers.length, 6)
  for (const samples of buffers) {
    const peak = samples.reduce((max, value) => Math.max(max, Math.abs(value)), 0)
    assert.ok(peak > 0.05 && peak < 1)
    assert.ok(Math.abs(samples[0]) < 0.001 && Math.abs(samples.at(-1)!) < 0.001)
  }
})

function race(series: games.SeriesName = 'formula') {
  const state = game.create(track, series)
  state.phase = 'race'
  state.controls.alone = false
  let heard = formulaCues(state).heard
  function listen(dt = 0.02) {
    state.seconds += dt
    const frame = formulaCues(state, heard)
    heard = frame.heard
    return frame.cues
  }
  return { state, listen }
}

test('full, boost, save the rest, boost again and run out', () => {
  const { state, listen } = race(), { duel } = state.players[1]
  duel.charge = 1
  assert.deepEqual(listen(), [{ player: 1, sound: 'full' }])
  assert.deepEqual(listen(), [])
  duel.boosting = true
  duel.charge = 0.8
  assert.deepEqual(listen(), [{ player: 1, sound: 'boost' }])
  assert.deepEqual(listen(), [])
  duel.boosting = false
  assert.deepEqual(listen(), [])
  duel.boosting = true
  assert.deepEqual(listen(), [{ player: 1, sound: 'boost' }])
  duel.boosting = false
  duel.charge = 0
  assert.deepEqual(listen(), [{ player: 1, sound: 'empty' }])
  assert.deepEqual(listen(), [])
})

test('passes rise with the streak and old sounds stay quiet on reload', () => {
  const { state, listen } = race(), { duel } = state.players[0]
  duel.passed = 0
  let rate = 0
  for (let i = 1; i <= 11; i++) {
    duel.streak = i
    const cues = listen()
    assert.equal(cues.length, 1)
    assert.equal(cues[0].sound, 'pass')
    assert.ok(cues[0].rate! > rate)
    rate = cues[0].rate!
  }
  duel.charge = 1
  duel.boosting = true
  const frame = formulaCues(state)
  assert.deepEqual(frame.cues, [])
  assert.deepEqual(formulaCues(state, frame.heard).cues, [])
  duel.boosting = false
  duel.charge = 0
  assert.equal(formulaCues(state, frame.heard).cues[0].sound, 'empty')
})

test('losing places sounds once in two seconds and skips pit exits', () => {
  const { state, listen } = race(), { duel } = state.players[0]
  state.field[0].pit.lane = { step: 'out', along: 0, offset: 0 }
  listen(1)
  function pass(i: number) {
    state.field[i].racer.along = 10
    duel.inFront.push(i + 2)
  }
  state.field[0].pit.lane = null
  pass(0)
  assert.deepEqual(listen(1), [])
  pass(1)
  assert.deepEqual(listen(1), [{ player: 0, sound: 'lost' }])
  pass(2)
  assert.deepEqual(listen(1.75), [])
  pass(3)
  assert.deepEqual(listen(0.25), [{ player: 0, sound: 'lost' }])
})

test('qualifying ends once per listener, including a timeout', () => {
  const { state, listen } = race()
  game.begin(state, track)
  assert.deepEqual(listen(), [])
  state.qualifying!.times[1] = 62
  assert.deepEqual(listen(), [{ player: 1, sound: 'lap' }])
  state.qualifying!.board = 7
  assert.deepEqual(listen(), [{ player: 0, sound: 'lap' }])
  assert.deepEqual(formulaCues(state).cues, [])
  game.start(state, track)
  assert.deepEqual(listen(), [])
})

test('only the nearest two running field cars on each side', () => {
  const { state } = race()
  state.players.forEach(({ car }, i) => Object.assign(car, { x: 100 * i, z: 0 }))
  state.field.forEach(({ car }, i) => Object.assign(car, { x: 10 * i, z: 0 }))
  state.field[0].car.wrecked = 1
  assert.deepEqual(nearby(state, 0).map(n => n.car), [state.field[1].car, state.field[2].car])
  assert.deepEqual(nearby(state, 1).map(n => n.car), [state.field[9].car, state.field[8].car])
  state.players[0].car.z = 100
  assert.deepEqual(nearby(state, 0), [])
})

test('no duel cues for the solo opponent, NASCAR or Dakar', () => {
  for (const series of ['formula', 'nascar', 'dakar'] as const) {
    const { state, listen } = race(series)
    state.controls.alone = series === 'formula'
    state.players[1].duel.boosting = true
    assert.deepEqual(listen(), [])
  }
})
