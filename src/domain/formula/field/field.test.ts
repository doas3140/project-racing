import assert from 'node:assert/strict'
import test from 'node:test'
import * as conditions from '../../conditions/api.ts'
import * as game from '../../game/api.ts'
import * as games from '../../games/api.ts'
import { pedals } from './field.ts'

const track = games.MAPS.circuit.create()

test('twelve cars qualify and race two laps without getting stuck', t => {
  t.mock.method(Math, 'random', () => 0.5)
  const state = game.create(track)
  state.watch = true
  state.totalLaps = 2
  game.begin(state, track)
  state.conditions = conditions.create('steady')
  assert.ok(state.qualifying)
  assert.equal(state.field.length, 0)
  assert.ok(state.players.every(player => player.duel.charge === 1))
  for (let i = 0; state.qualifying && i < 150 / game.STEP; i++) game.step(state, track, game.STEP)
  assert.equal(state.phase, 'countdown')
  assert.equal(state.field.length, 10)
  const racers = game.racers(state), stuck = racers.map(() => 0)
  assert.equal(new Set(racers.map(r => r.along)).size, 12)
  const cars = [...state.players, ...state.field]
  const racing = () => state.phase !== 'results'
  for (let i = 0; i < 360 / game.STEP && racing(); i++) {
    game.step(state, track, game.STEP)
    if (!state.seconds) continue
    cars.forEach(({ car, racer }, j) => {
      if (racer.finished === null && (Math.abs(car.speed) < 2 || racer.wrongWay > 0)) stuck[j] += game.STEP
    })
  }
  assert.equal(state.phase, 'results')
  assert.ok(state.players.every(p => p.racer.laps.length === 2))
  racers.forEach((racer, i) => {
    assert.ok(racer.finished !== null || racer.along >= track.lap, `car ${i} drove ${racer.along} m`)
    assert.ok(stuck[i] <= 10, `car ${i} stuck for ${stuck[i]} s`)
  })
})

test('a rival blocks once and leaves the other side open for five more seconds', () => {
  const state = game.create(track), driver = state.field[0]
  driver.skill = 1
  driver.racer.along = 100
  const me = { car: driver.car, along: 100, offset: 0 }
  const attacker = { car: state.players[0].car, along: 90, offset: 4 }
  const step = () => pedals(driver, me, [me, attacker], [90], track, state.conditions.road, game.STEP)
  for (let i = 0; !driver.guarding && i < 120; i++) step()
  assert.equal(driver.guard, 1)
  assert.ok(driver.guarding > 0)
  assert.equal(driver.tired - driver.guarding, 5)
  attacker.offset = -4
  for (let i = 0; driver.guarding && i < 240; i++) step()
  assert.equal(driver.guarding, 0)
  assert.ok(Math.abs(driver.tired - 5) < game.STEP + 1e-9)
  for (let i = 0; i < 5 / game.STEP - 2; i++) step()
  assert.equal(driver.guarding, 0)
  for (let i = 0; i < 3; i++) step()
  assert.equal(driver.guard, -1)
  assert.ok(driver.guarding > 0)
})
