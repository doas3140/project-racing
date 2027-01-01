import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../../game/api.ts'
import * as oval from '../../map/api.ts'
import * as emergencies from '../api.ts'
import * as pileUps from './api.ts'

const track = oval.create(), random = () => 0.5
function pack(...meters: number[]) {
  const state = game.create(track, 'nascar')
  state.emergencies.wait = Infinity
  state.emergencies.pileUp.pause = 0
  state.players[0].racer.along = 500
  state.traffic = state.traffic.slice(0, meters.length)
  state.traffic.forEach(({ racer }, i) => { racer.along = 500 + meters[i] })
  const { emergencies: events, players, traffic } = state
  function run(seconds: number) {
    let big = false
    for (let i = 0; i < 120 * seconds; i++) {
      if (pileUps.update(events.pileUp, players, traffic, track, game.STEP, random)) big = true
    }
    return big
  }
  return { state: events, players, traffic, run }
}

test('only the middle of the pack makes it nervous, and leaving it calms it down', () => {
  const { state, traffic, run } = pack(10, 20)
  const sign = () => emergencies.sign(state, 0, 500, track)?.kind
  run(3)
  assert.equal(state.pileUp.nerves[0], 0)
  traffic[0].racer.along = 490
  run(2.4)
  assert.equal(sign(), undefined)
  run(0.1)
  assert.equal(sign(), 'nervous')
  run(1)
  assert.ok(Math.abs(state.pileUp.nerves[0] - 0.5) < 0.001)
  traffic[1].racer.along = 480
  run(1)
  assert.ok(Math.abs(state.pileUp.nerves[0] - 0.3) < 0.001)
  assert.equal(sign(), undefined)
  run(2)
  assert.equal(state.pileUp.nerves[0], 0)
})

test('after 7 seconds the nearest car ahead spins and a crash of three cars counts as a big one', () => {
  const { state, traffic, run } = pack(-10, 10, 54, 56)
  run(6.9)
  assert.equal(state.pileUp.seconds, null)
  run(0.2)
  assert.equal(state.pileUp.along, 510)
  assert.equal(emergencies.sign(state, 0, 500, track)?.kind, 'pile-up')
  assert.equal(run(2), false)
  assert.deepEqual(traffic.map(({ car }) => car.spinning > 0), [true, true, true, false])
  assert.equal(state.pileUp.crashed, 3)
  assert.equal(run(1.5), true)
})

for (const count of [2, 3]) test(count === 3 ? 'the pace car comes after a big pile-up' : 'two cars crash without a pace car', () => {
  const { state, players, traffic } = pack(...[-10, 10, 30].slice(0, count))
  function run(seconds: number) {
    for (let i = 0; i < 120 * seconds; i++) emergencies.update(state, players, traffic, track, 5000, 10, game.STEP, random)
  }
  run(9)
  assert.equal(state.pileUp.crashed, count)
  assert.equal(state.paceCar, null)
  run(1.6)
  assert.equal(state.pileUp.seconds, null)
  assert.equal(!!state.paceCar, count === 3)
})

test('the pack calms down while something else happens on the track', () => {
  const { state, players, traffic } = pack(-10, 10)
  state.pileUp.nerves = [0.9, 0]; state.now = emergencies.make('fuel', 900, 1, track); state.stages = ['far', 'far']
  for (let i = 0; i < 120 * 5; i++) emergencies.update(state, players, traffic, track, 5000, 10, game.STEP, random)
  assert.equal(state.pileUp.nerves[0], 0)
})
