import assert from 'node:assert/strict'
import test from 'node:test'
import * as map from '../map/api.ts'
import * as games from '../games/api.ts'
import * as game from './api.ts'

const track = games.MAPS.desert.create(), oval = games.MAPS.oval.create(), first = games.MAPS.circuit.create()

// Puts a player somewhere on the track, in a running race.
function race(along: number, away = 0, backwards = false) {
  const state = game.create(track, 'dakar')
  game.start(state, track); state.phase = 'race'
  const { car, racer } = state.players[0], at = map.placeAt(track, along, away)
  Object.assign(car, at, { heading: at.heading + (backwards ? Math.PI : 0), y: track.ground!(at.x, at.z) })
  Object.assign(racer, { along, index: map.locate(track, at.x, at.z, -1).index })
  return { state, car, racer }
}
const go = (state: game.State, seconds: number) => { for (let i = 0; i < 120 * seconds; i++) game.step(state, track, game.STEP) }

test('a truck that is lost or blows up comes back on the sand', () => {
  for (const along of [700, 1900, 3300, 5000]) {
    const lost = race(along, 151)
    game.step(lost.state, track, game.STEP)
    assert.ok(Math.abs(map.locate(track, lost.car.x, lost.car.z, lost.racer.index).offset) < 1)
    const wreck = race(along)
    Object.assign(wreck.car, { damage: 1, burning: 0.1 })
    go(wreck.state, 5)
    assert.deepEqual([wreck.car.damage, wreck.car.wrecked], [0, 0])
    for (const { car } of [lost, wreck]) assert.ok(Math.abs(car.y - track.ground!(car.x, car.z)) < 0.5)
  }
})

test('driving away behind the start of the desert brings you back to the start', () => {
  const { state, car, racer } = race(-100, 0, true)
  state.controls.held.KeyW = true
  let lowest = 0
  for (let i = 0; i < 120 * 12; i++) { game.step(state, track, game.STEP); lowest = Math.min(lowest, racer.along) }
  assert.ok(lowest > -155 && lowest < -140 && racer.along > 0 && Math.abs(car.x) < 1500, lowest + ' ' + racer.along)
})

test('after the finish, holding the gas does not put the car back again and again', () => {
  const { state, car, racer } = race(track.finish! + 100)
  racer.finished = 1; racer.laps = [1, 1, 1, 1, 1]; state.seconds = 2
  state.controls.held.KeyW = true
  go(state, 1)
  let jumps = 0
  for (let i = 0; i < 120 * 10; i++) { const { x, z } = car; game.step(state, track, game.STEP); if (Math.hypot(car.x - x, car.z - z) > 0.5) jumps++; assert.equal(racer.stuck, 0) }
  assert.equal(jumps, 0)
})

test('a game from before there were different races still opens', () => {
  const old = JSON.parse(JSON.stringify(game.create(oval, 'nascar')))
  delete old.series; old.map = 'map-2'; old.phase = 'race'
  for (const { car, pit, racer } of old.players) {
    for (const name of ['kind', 'damage', 'burning', 'wrecked', 'spinning', 'safe', 'y', 'vy', 'air', 'pitch', 'roll']) delete car[name]
    car.tire = 'hard'; pit.next = 'wings'; racer.index = 99999
  }
  const state = game.repair(game.keep(old, game.create(first)))
  assert.deepEqual([state.series, 'map' in state, state.players[0].car.kind, state.players[0].car.tire, state.players[0].pit.next], ['nascar', false, 'stock-car', 'dry', null])
  assert.equal(game.fits(state, oval), false)
  game.openMenu(state, oval)
  assert.ok(game.fits(state, oval))
  game.start(state, oval)
  for (let i = 0; i < 120 * 8; i++) game.step(state, oval, game.STEP)
  assert.ok(state.players.every(({ car }) => Object.values(car).every(value => typeof value !== 'number' || Number.isFinite(value))))
})
