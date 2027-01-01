import test from 'node:test'
import assert from 'node:assert/strict'
import * as conditions from '../conditions/api.ts'
import * as weathers from '../conditions/weather/weather.ts'
import * as game from '../game/api.ts'
import * as map from '../map/api.ts'
import * as map3 from './map/route/api.ts'
import * as race from '../race/api.ts'
import * as pitStop from '../race/pit-stop/api.ts'

const track = map3.create()
function drive(state: game.State, player: number, side: number) {
  const { car, racer } = state.players[player], keys = [['KeyW', 'KeyA', 'KeyS', 'KeyD'], ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']][player]
  const goal = map.placeAt(track, racer.along + 10 + Math.abs(car.speed) * 0.6, side), turn = Math.atan2(goal.x - car.x, goal.z - car.z) - car.heading, angle = Math.atan2(Math.sin(turn), Math.cos(turn)), { held } = state.controls
  held[keys[0]] = true; held[keys[2]] = false; held[keys[1]] = angle > 0.04; held[keys[3]] = angle < -0.04
}

test('trucks drive over the sand hills from A to B, and fly sometimes', () => {
  const state = game.create(track, 'dakar')
  game.start(state, track)
  let steps = 0, flying = 0, longest = 0, fastest = 0, low = Infinity, high = -Infinity, put = 0
  while (state.phase !== 'results' && steps++ < 120 * 600) {
    drive(state, 0, -3); drive(state, 1, 3)
    const before = state.players[0].car.x
    game.step(state, track, game.STEP)
    const { car } = state.players[0]
    if (Math.abs(car.x - before) > 2) put++
    if (car.air > 0.12) flying++
    longest = Math.max(longest, car.air); fastest = Math.max(fastest, car.speed); low = Math.min(low, car.y); high = Math.max(high, car.y)
    assert.ok(Number.isFinite(car.x + car.y + car.z + car.vy + car.pitch))
    assert.ok(car.y >= track.ground!(car.x, car.z) - 0.6)
    assert.equal(state.conditions.weather.rain, 0)
  }
  console.log('desert', Math.round(track.finish!), 'm, parts', state.players[0].racer.laps.map(race.showTime).join('  '), '| total', race.showTime(state.players[0].racer.finished), '| fastest', Math.round(fastest * 3.6), 'km/h | in the air', Math.round(flying / steps * 100) + '%, longest jump', longest.toFixed(1), 's | height', low.toFixed(0), 'to', high.toFixed(0), '| put back', put)
  assert.deepEqual(state.players.map(player => player.racer.laps.length), [5, 5])
  assert.ok(flying > 120 && longest < 5 && high - low > 10)
  assert.ok(state.players[0].racer.finished! < 300)
})

test('there is never rain in the desert, but sandstorms come', () => {
  const now = conditions.create('desert'), seen = new Set<string>()
  for (let i = 0; i < 120 * 1500; i++) { conditions.update(now, true, 1 / 120); seen.add(weathers.describe(now.weather)) }
  assert.equal(now.weather.rain + now.forecast.rain + now.road.wetness + now.road.snow, 0)
  assert.ok(seen.has('Dusty') || seen.has('Sandstorm'), [...seen].join())
})

test('at a checkpoint the crew repairs the truck', () => {
  const state = game.create(track, 'dakar')
  game.start(state, track); state.phase = 'race'
  const { car, pit } = state.players[0]
  car.damage = 0.6
  pitStop.open(pit)
  state.controls.taps.push('Digit1')
  for (let i = 0; i < 240; i++) game.step(state, track, game.STEP)
  assert.equal(car.damage, 0)
})
