import test from 'node:test'
import assert from 'node:assert/strict'
import * as game from '../../../game/api.ts'
import * as map from '../../../map/api.ts'
import * as easyMap from '../../../nascar/map/api.ts'
import * as cars from '../api.ts'
import * as damage from './api.ts'

test('a car breaks after a few hard hits, and soft or repeated touches do nothing', () => {
  const car = cars.create(0, 0, 0)
  damage.hurt(car, damage.SOFTEST - 1)
  assert.equal(car.damage, 0)
  damage.hurt(car, 15); car.bump = 15
  const once = car.damage
  damage.hurt(car, 15)                                                       // Still the same crash
  assert.equal(car.damage, once)
  let hits = 1
  while (car.burning === 0 && hits < 50) { car.bump = 0; damage.hurt(car, 15); hits++ }
  assert.ok(hits >= 4 && hits <= 6, hits + ' hits')
  assert.ok(damage.power(car) < 1)
})

test('a burning car blows up, stays where it is, and comes back like new on the road', () => {
  const track = easyMap.create(), state = game.create(track)
  game.start(state, track)
  state.phase = 'race'
  const { car, racer } = state.players[0]
  const run = (seconds: number) => { for (let i = 0; i < seconds * 120; i++) game.step(state, track, game.STEP) }
  state.controls.held.KeyW = true
  run(2)
  car.damage = 0.95; car.safe = 0; car.bump = 0
  damage.hurt(car, 20)
  assert.ok(car.burning > 0)
  run(damage.BURN_SECONDS - 0.2)
  assert.ok(car.wrecked === 0 && car.speed > 5)                              // It still drives while it burns
  run(0.4)
  assert.ok(car.wrecked > 0)
  const along = racer.along
  run(damage.WRECK_SECONDS - 0.6)
  assert.ok(car.wrecked > 0 && racer.along - along < 40)
  for (let i = 0; i < 0.6 * 120 && car.wrecked; i++) game.step(state, track, game.STEP)      // Right when it is back, before it makes room for others
  assert.deepEqual([car.wrecked, car.burning, car.damage], [0, 0, 0])
  assert.ok(Math.abs(map.locate(track, car.x, car.z, racer.index).offset) < 2)
  run(3)
  assert.ok(car.speed > 10)
})
