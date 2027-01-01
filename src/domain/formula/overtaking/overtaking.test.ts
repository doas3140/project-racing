import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as games from '../../games/api.ts'
import { count, create, drive, use } from './overtaking.ts'

const track = games.MAPS.circuit.create()

test('charge fills close behind a car and pulling out spends it', () => {
  const { players, conditions } = game.create(track), duel = create()
  const me = { car: players[0].car, along: 100, offset: 0 }
  const other = { car: players[1].car, along: 90, offset: 0 }
  const step = (steer = 0) => drive(duel, me, 0, { gas: 1, brake: 0, steer }, [me, other], track, conditions.road, false, game.STEP)
  step()
  other.along = 150
  step()
  other.along = 110
  other.offset = 4
  step()
  assert.equal(duel.charge, 0)
  other.offset = 0
  for (let i = 0; i < 5 / game.STEP; i++) step()
  assert.equal(duel.charge, 1)
  assert.equal(duel.boosting, false)
  step(-1)
  assert.ok(duel.boosting && duel.lane! < 0)
  use(duel, false, game.STEP)
  assert.ok(duel.charge < 1)
})

test('the button starts and saves a boost even in clean air', () => {
  const duel = create()
  use(duel, true, game.STEP)
  assert.equal(duel.boosting, false)
  duel.charge = 0.2
  use(duel, true, game.STEP)
  assert.ok(duel.boosting)
  const left = duel.charge
  use(duel, true, game.STEP)
  assert.equal(duel.boosting, false)
  assert.equal(duel.charge, left)
  use(duel, true, 1)
  assert.equal(duel.charge, 0)
  assert.equal(duel.boosting, false)
})

test('each pass gives charge back and quick passes make a streak', () => {
  const duel = create(), cars = [0, 10, 20].map(along => ({ along, plays: true }))
  count(duel, 0, cars, game.STEP)
  cars[0].along = 11
  assert.equal(count(duel, 0, cars, 1), 1)
  const reward = duel.charge
  assert.ok(reward > 0)
  cars[0].along = 21
  assert.equal(count(duel, 0, cars, 8), 1)
  assert.equal(duel.streak, 2)
  assert.equal(duel.charge, Math.min(1, reward * 2))
  assert.equal(count(duel, 0, cars, 9), 0)
  assert.equal(duel.streak, 0)
})

test('a rival going into the pits and coming out behind is no pass', () => {
  const duel = create(), cars = [0, 10].map(along => ({ along, plays: true }))
  count(duel, 0, cars, game.STEP)
  cars[1].plays = false
  assert.equal(count(duel, 0, cars, game.STEP), 0)
  cars[0].along = 12
  cars[1].plays = true
  assert.equal(count(duel, 0, cars, game.STEP), 0)
  assert.equal(duel.charge, 0)
})

test('a boost that the player stops stays saved until the stick is let go', () => {
  const duel = create()
  duel.charge = 1; duel.boosting = true
  use(duel, true, 1 / 120)
  assert.deepEqual([duel.boosting, duel.saved, duel.charge], [false, true, 1])
})
