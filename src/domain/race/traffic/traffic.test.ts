import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as map from '../../map/api.ts'
import * as map1 from '../../formula/map/api.ts'
import * as map2 from '../../nascar/map/api.ts'
import { COUNT } from './api.ts'

const track = map2.create()
function begin() { const state = game.create(track, 'nascar'); game.start(state, track); state.phase = 'race'; return state }
const run = (state: game.State, seconds: number, each = () => {}) => { for (let i = 0; i < 120 * seconds; i++) { game.step(state, track, game.STEP); each() } }

test('only the stock car race has computer cars', () => {
  assert.equal(begin().traffic.length, COUNT)
  assert.equal(game.create(map1.create()).traffic.length, 0)
})

test('computer cars drive around in their packs without crashing, also in the rain and the snow', () => {
  for (const [wetness, snow] of [[0, 0], [100, 0], [100, 100]]) {
    const state = begin(); state.emergencies.wait = Infinity
    const before = state.traffic.map(({ racer }) => racer.along)
    for (const player of state.players) player.car.wrecked = 1e9                 // Only the computer cars drive
    run(state, 90, () => { Object.assign(state.conditions.road, { wetness, snow }) })
    const driven = state.traffic.map(({ racer }, i) => Math.round(racer.along - before[i]))
    console.log('traffic on wetness', wetness, 'snow', snow, driven.join(' '), 'm, damage', Math.max(...state.traffic.map(({ car }) => car.damage)))
    for (const { car, racer, lane } of state.traffic) {
      assert.equal(car.damage, 0)
      assert.ok(Math.abs(map.locate(track, car.x, car.z, racer.index).offset - lane) < 2.5)
    }
    assert.ok(Math.min(...driven) > 2500)
  }
})

test('ramming a pack makes a pile-up, and afterwards everybody drives again', () => {
  const state = begin(); state.emergencies.wait = Infinity
  const { car, racer } = state.players[0], spun = new Set<number>()
  state.players[1].car.wrecked = 1e9
  const last = state.traffic[2]
  while (last.racer.along < track.length * 0.42) run(state, 0.1)              // Now the pack is on the far straight
  const along = last.racer.along - 20, place = map.placeAt(track, along, last.lane)
  Object.assign(car, place, { vx: Math.sin(place.heading) * 84, vz: Math.cos(place.heading) * 84, speed: 84 })
  state.players[0].steering.lane = last.lane
  Object.assign(racer, { along, index: map.locate(track, place.x, place.z, -1).index })
  run(state, 6, () => state.traffic.forEach((rival, i) => { if (rival.car.spinning > 0) spun.add(i) }))
  console.log('pile-up:', spun.size, 'cars')
  assert.ok(spun.size >= 2)
  const before = state.traffic.map(rival => rival.racer.along)
  car.wrecked = 1e9
  run(state, 25)
  state.traffic.forEach((rival, i) => assert.ok(rival.racer.along - before[i] > 700, i + ' drove ' + (rival.racer.along - before[i])))
})
