import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as games from '../../games/api.ts'
import * as items from './api.ts'

const track = games.MAPS.playroom.create()
function begin() { const state = game.create(track, 'toys'); state.rivals = []; state.phase = 'race'; return state }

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

test('toy boxes: a repair only for a broken car, and a parachute that slows the other one down', () => {
  const boxes = games.SERIES.toys.boxes, found = (damaged: boolean) => new Set(Array.from({ length: 100 }, (_, i) => items.pick(-50, i / 100, boxes, damaged)))
  assert.deepEqual([...found(true)].sort(), ['oil', 'parachute', 'repair', 'rocket', 'shield'])
  assert.ok(!found(false).has('repair'))
  assert.ok((['formula', 'nascar', 'dakar'] as const).every(name => !games.SERIES[name].boxes))   // Only the toys have boxes
  const state = begin(), [red, blue] = state.players
  red.car.damage = 0.6; red.pocket.holding = 'repair'; items.use(red.pocket, state.items, red.car, track, blue)
  assert.equal(red.car.damage, 0)
  for (const { car } of state.players) Object.assign(car, { vx: Math.sin(car.heading) * 35, vz: Math.cos(car.heading) * 35, speed: 35 })
  state.controls.held.KeyW = state.controls.held.ArrowUp = true
  red.pocket.holding = 'parachute'; items.use(red.pocket, state.items, red.car, track, blue)
  for (let i = 0; i < 120 * 1.6; i++) game.step(state, track, game.STEP)
  console.log('after 1.6 seconds: free', Math.round(red.car.speed * 3.6), 'km/h, with a parachute', Math.round(blue.car.speed * 3.6))
  assert.ok(blue.car.speed < red.car.speed * 0.8 && blue.car.speed > 20)
})
