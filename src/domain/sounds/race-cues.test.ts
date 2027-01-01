import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../game/api.ts'
import * as games from '../games/api.ts'
import { flapPeriod, proximity, raceCues, tickPeriod } from './race-cues.ts'

const track = games.MAPS.oval.create()

function race(series: games.SeriesName = 'nascar') {
  const state = game.create(track, series)
  state.phase = 'race'
  state.controls.alone = false
  let heard = raceCues(state, track).heard
  function listen(dt = 0.02) {
    state.seconds += dt
    const frame = raceCues(state, track, heard)
    heard = frame.heard
    return frame.cues.map(cue => cue.sound + (cue.player ?? ''))
  }
  return { state, listen }
}

test('one bang, then flaps only while rolling on the flat', () => {
  const { state, listen } = race(), { car } = state.players[0]
  car.wear = 1
  assert.deepEqual(listen(), ['bang0'])
  assert.deepEqual(listen(1), [])
  car.speed = -25
  assert.deepEqual(listen(), ['flap0'])
  assert.deepEqual(listen(0.1), [])
  assert.deepEqual(listen(0.11), ['flap0'])
  car.wear = 0
  assert.deepEqual(listen(1), [])
  assert.ok(flapPeriod(15) > flapPeriod(30))
})

test('the crew works on one side, then releases the car once', () => {
  const { state, listen } = race(), { pit } = state.players[1]
  pit.lane = { step: 'in', along: 0, offset: 0 }
  pit.changing = 3
  assert.deepEqual(listen(), [])
  pit.lane.step = 'standing'
  assert.deepEqual(listen(), ['gun1'])
  assert.deepEqual(listen(), [])
  pit.changing = 2
  assert.deepEqual(listen(), ['gun1'])
  pit.changing = 0
  pit.lane.step = 'out'
  assert.deepEqual(listen(), ['go1'])
  assert.deepEqual(listen(), [])
})

test('the tick follows the warning and quickens as the pack loses patience', () => {
  const { state, listen } = race(), { nerves } = state.emergencies.pileUp
  nerves[1] = 0.3
  assert.deepEqual(listen(1), [])
  nerves[1] = 0.5
  assert.deepEqual(listen(0.4), ['tick1'])
  assert.deepEqual(listen(0.15), [])
  nerves[1] = 0.95
  assert.deepEqual(listen(), ['tick1'])
  assert.ok(tickPeriod(1) < tickPeriod(0.7))
})

test('one crowd, nearby impacts on both sides, close hits grouped', () => {
  const { state, listen } = race(), { pileUp } = state.emergencies
  pileUp.seconds = 0
  assert.deepEqual(listen(), ['oh', 'crash0', 'crash1'])
  pileUp.crashed++
  assert.deepEqual(listen(), [])
  pileUp.crashed++
  assert.deepEqual(listen(0.1), ['crash0', 'crash1'])
  assert.deepEqual(listen(0.2), [])
  assert.ok(proximity(999, 5, 1000) > proximity(250, 5, 1000))
  assert.equal(proximity(999, 5, 1000), proximity(11, 5, 1000))
})

test('overtime and the green flag each sound once, even when green starts at zero', () => {
  const { state, listen } = race(), e = state.emergencies
  e.paceCar = { along: 0, speed: 0, offset: 0, seconds: 1, leader: 0, green: null }
  e.overtime = 1
  assert.deepEqual(listen(), ['overtime'])
  e.overtime++
  e.paceCar.green = 0
  assert.deepEqual(listen(), ['green', 'cheer'])
  e.paceCar.green++
  assert.deepEqual(listen(), [])
})

test('stage places follow lap times, with no jingle or tire sounds from the computer', () => {
  const { state, listen } = race(), [left, right] = state.players
  right.racer.laps.push(20, 20, 20)
  assert.deepEqual(listen(), ['second0', 'first1'])
  left.racer.laps.push(21, 21, 21)
  assert.deepEqual(listen(), [])
  state.controls.alone = true
  right.car.wear = 1
  left.racer.laps.push(19, 19, 19)
  assert.deepEqual(listen(), ['first0'])
})

test('joining mid-race skips old events and resumes the next flap and gun', () => {
  const { state } = race(), { car, racer } = state.players[0]
  car.wear = 1
  car.speed = 25
  racer.laps.push(20, 20, 20)
  const other = state.players[1].pit
  other.lane = { step: 'standing', along: 1, offset: 0 }
  other.changing = 1
  state.emergencies.overtime = 2
  state.emergencies.pileUp.seconds = 1
  state.emergencies.pileUp.crashed = 4
  state.seconds = 90
  const frame = raceCues(state, track)
  assert.deepEqual(frame.cues, [])
  state.seconds += 0.3
  other.changing -= 0.3
  assert.deepEqual(raceCues(state, track, frame.heard).cues.map(c => c.sound), ['flap', 'gun'])
})

test('no extra sounds in Formula or Dakar', () => {
  for (const series of ['formula', 'dakar'] as const) {
    const { state, listen } = race(series)
    state.players[0].car.wear = 1
    state.players[1].racer.laps.push(1, 1, 1)
    state.emergencies.overtime = 1
    state.emergencies.pileUp.seconds = 0
    assert.deepEqual(listen(), [])
  }
})
