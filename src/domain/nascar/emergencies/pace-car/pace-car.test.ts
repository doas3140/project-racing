import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../../game/api.ts'
import * as games from '../../../games/api.ts'
import * as map from '../../../map/api.ts'
import * as pitStop from '../../../race/pit-stop/api.ts'
import * as oval from '../../map/api.ts'
import * as emergencies from '../api.ts'

const track = oval.create()
test.beforeEach(t => {
  if ('mock' in t) t.mock.method(Math, 'random', () => 0.5)
})

function accident(state: game.State) {
  state.emergencies.now = emergencies.make('accident', (state.players[1].racer.along - 50) % track.length, 1, track)
  state.emergencies.stages = ['passed', 'passed']
  game.step(state, track, game.STEP)
  state.emergencies.wait = Infinity
}

function restart(second: 'inside' | 'outside', lastLap = false, first: 'inside' | 'outside' = 'inside', each = (_state: game.State) => {}) {
  const state = game.create(track, 'nascar')
  game.start(state, track); state.phase = 'race'; state.traffic = []
  state.controls.held.KeyW = state.controls.held.ArrowUp = true
  const laps = lastLap ? games.raceLaps(state) - 1 : 0
  state.players.forEach(({ car, racer }, i) => {
    const along = (laps + 1) * track.lap - 250 - i * 80, place = map.placeAt(track, along, 0)
    Object.assign(car, place, { speed: 60, vx: Math.sin(place.heading) * 60, vz: Math.cos(place.heading) * 60, turn: 0 })
    Object.assign(racer, { along, laps: Array(laps).fill(20), index: map.locate(track, place.x, place.z, -1).index })
  })
  accident(state)
  assert.ok(state.emergencies.paceCar)
  assert.deepEqual(emergencies.choices(state.emergencies, []), ['inside', 'outside'])
  state.players.forEach(({ pit, car }, i) => pitStop.choose(pit, car, i ? second : first))
  for (let i = 0; i < 120 * 25 && state.emergencies.paceCar.green === null; i++) {
    each(state)
    game.step(state, track, game.STEP)
    for (const { racer } of state.players) assert.equal(racer.finished, null)
  }
  assert.equal(state.emergencies.paceCar.green, 0)
  return state
}

const offset = ({ car, racer }: game.Player) => map.locate(track, car.x, car.z, racer.index).offset

test('on different sides the players are next to each other at green', () => {
  const [first, second] = restart('outside').players
  assert.ok(Math.abs(first.racer.along - second.racer.along) < 7)
  assert.ok(offset(second) - offset(first) > 5)
  assert.ok(pitStop.power(second.pit) > pitStop.power(first.pit))
})

test('on the same side the second player stays behind at green', () => {
  const [first, second] = restart('inside').players
  const gap = first.racer.along - second.racer.along
  assert.ok(gap > 7 && gap < 32)
  assert.ok(Math.abs(offset(first) - offset(second)) < 5)
})

test('an early pace car adds no laps', () => {
  assert.equal(restart('outside').emergencies.overtime, 0)
})

test('both players pass the old finish behind the pace car and race two whole laps after green', () => {
  const state = restart('outside', true), laps = games.laps(state.series, state.totalLaps)
  for (const { racer } of state.players) assert.equal(racer.laps.length, laps)
  assert.equal(state.emergencies.overtime, 3)
  // Finish the lap already under way at green, then drive two whole laps.
  for (let i = 0; i < 120 * 120 && state.phase === 'race'; i++) {
    game.step(state, track, game.STEP)
    for (const { racer } of state.players) if (racer.laps.length < laps + 3) assert.equal(racer.finished, null)
  }
  assert.equal(state.phase, 'results')
  for (const { racer } of state.players) {
    assert.notEqual(racer.finished, null)
    assert.equal(racer.laps.length, laps + 3)
  }
})

test('another accident in overtime cannot bring the pace car back', () => {
  const state = restart('outside', true), laps = games.raceLaps(state)
  for (let i = 0; i < 120 * 6; i++) game.step(state, track, game.STEP)
  assert.equal(state.emergencies.paceCar, null)
  accident(state)
  assert.equal(state.emergencies.now, null)
  assert.equal(state.emergencies.paceCar, null)
  assert.equal(games.raceLaps(state), laps)
})

test('the second player on the shorter inside still cannot get in front', () => {
  let most = -Infinity
  restart('inside', false, 'outside', ({ players: [first, second] }) => { most = Math.max(most, second.racer.along - first.racer.along) })
  assert.ok(most < 2, 'in front by ' + most)
})

test('the side where you really are counts, and not only what you chose', () => {
  const state = restart('outside', false, 'inside', ({ controls }) => { controls.held.ArrowLeft = true })
  assert.ok(offset(state.players[1]) < 0)
  assert.equal(state.players[1].pit.plan, 'inside')
})

test('the computer starts on the side it chose', () => {
  for (const second of ['inside', 'outside'] as const) {
    const state = restart(second, false, second === 'inside' ? 'outside' : 'inside', state => { state.computers = state.computers.map(driver => driver ?? { luck: 0.5, lane: 0 }) })
    assert.equal(offset(state.players[1]) > 2.5, second === 'outside')
    assert.equal(offset(state.players[1]) < -2.5, second === 'inside')
  }
})

test('a race from before the pace car remembered the first player goes on', () => {
  const state = restart('outside'); state.emergencies.paceCar!.green = null
  delete (state.emergencies.paceCar as { leader?: number }).leader
  game.repair(state); game.step(state, track, game.STEP)
  assert.equal(state.emergencies.paceCar!.leader, 0)
})
