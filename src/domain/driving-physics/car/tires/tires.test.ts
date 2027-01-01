import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../../game/api.ts'
import * as map2 from '../../../nascar/map/api.ts'
import * as tires from './api.ts'

const track = map2.create()
// Only gas, straight on from the start line.
function speedAfter(tire: tires.Tire, wetness: number, snow = 0) {
  const state = game.create(track, 'nascar')
  game.start(state, track)
  state.phase = 'race'
  state.players[0].car.tire = tire
  state.controls.held.KeyW = true
  for (let i = 0; i < 120 * 5; i++) { Object.assign(state.conditions.road, { wetness, snow }); game.step(state, track, game.STEP) }
  return state.players[0].car.speed
}

test('the right tires are faster, also when the car goes straight', () => {
  for (const [best, wetness, snow] of [['dry', 0, 0], ['wet', 40, 0], ['wet', 100, 0], ['snow', 100, 100]] as const) {
    const right = speedAfter(best, wetness, snow)
    for (const other of tires.TIRES) if (other !== best) assert.ok(speedAfter(other, wetness, snow) < right * 0.99, other + ' is too fast at wetness ' + wetness)
  }
  assert.ok(speedAfter('dry', 100) < speedAfter('wet', 100) * 0.85)
})
