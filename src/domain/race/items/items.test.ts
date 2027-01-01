import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as games from '../../games/api.ts'
import * as items from './api.ts'

const track = games.MAPS.oval.create()
function begin() { const state = game.create(track, 'nascar'); state.traffic = []; state.phase = 'race'; return state }

test('driving into a box gives an item, and the box comes back', () => {
  const state = begin(), { car, racer, pocket } = state.players[0], [spot] = items.spots(track)
  Object.assign(car, { x: spot.x, z: spot.z }); racer.index = Math.round(spot.along / track.step)
  game.step(state, track, game.STEP)
  assert.ok(pocket.holding); assert.ok(state.items.taken[0] > 0)
  car.x += 30
  for (let i = 0; i < 120 * (items.BOX_SECONDS + 1); i++) game.step(state, track, game.STEP)
  assert.equal(state.items.taken[0], 0)
})

test('oil spins a car out, but not one with a shield', () => {
  for (const shield of [false, true]) {
    const state = begin(), [red, blue] = state.players
    red.pocket.holding = 'oil'; items.use(red.pocket, state.items, red.car, track)
    assert.equal(red.pocket.holding, null)
    if (shield) { blue.pocket.holding = 'shield'; items.use(blue.pocket, state.items, blue.car, track) }
    const [oil] = state.items.oils
    Object.assign(blue.car, { x: oil.x, z: oil.z, vx: Math.sin(blue.car.heading) * 40, vz: Math.cos(blue.car.heading) * 40, speed: 40 })
    game.step(state, track, game.STEP)
    assert.equal(blue.car.spinning > 0, !shield)
  }
})

test('the one behind gets a rocket more often', () => {
  const rockets = (lead: number) => Array.from({ length: 100 }, (_, i) => items.pick(lead, i / 100)).filter(item => item === 'rocket').length
  assert.ok(rockets(-50) > 3 * rockets(50))
})
