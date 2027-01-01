import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as map from '../../map/api.ts'
import * as map1 from '../../formula/map/api.ts'
import * as pitStop from './api.ts'

const track = map1.create(), pit = track.pitLane!

/** Player 1 drives along the start straight with the keys. side: where it wants to be, 9 is the pit lane. Returns what happened. */
function pass(side: number, press?: string) {
  const state = game.create(track)
  game.start(state, track); state.phase = 'race'
  const { car, racer, pit: stop } = state.players[0], from = track.length - 170
  Object.assign(car, map.placeAt(track, from, 4)); Object.assign(racer, { along: from, index: map.locate(track, car.x, car.z, -1).index })
  const way = map.placeAt(track, from); Object.assign(car, { vx: Math.sin(way.heading) * 20, vz: Math.cos(way.heading) * 20, speed: 20 })
  let steps = 0, standing = 0, hinted = false, chose = false, grass = 0, inLane = false
  while (racer.along < track.length + 200 && steps++ < 120 * 60) {
    const offset = map.locate(track, car.x, car.z, racer.index).offset, goal = map.placeAt(track, racer.along + 14, racer.along > track.length + pit.entry[1] ? 0 : Math.min(side, offset + 4))
    const turn = Math.atan2(goal.x - car.x, goal.z - car.z) - car.heading, angle = Math.atan2(Math.sin(turn), Math.cos(turn)), { held } = state.controls
    held.KeyW = car.speed < 40; held.KeyS = false; held.KeyA = angle > 0.03; held.KeyD = angle < -0.03
    if (press && stop.choosing > 0) { if (!chose) state.controls.taps.push(press); chose = true }
    game.step(state, track, game.STEP)
    hinted ||= stop.near; inLane ||= stop.lane !== null
    if (stop.lane?.step === 'standing') standing++
    if (inLane && car.onGrass) grass++
    assert.ok(Number.isFinite(car.x + car.z + car.heading))
  }
  return { seconds: steps / 120, standing: standing / 120, hinted, inLane, grass, tire: car.tire, laps: racer.laps.length, lane: stop.lane }
}

test('in the formula race a car drives into the pit lane, gets new tires in 3 seconds, and the lap counts', () => {
  const stop = pass(9.5, 'Digit3'), road = pass(0), nothing = pass(9.5)
  console.log('pit stop takes', stop.seconds.toFixed(1), 's, the road', road.seconds.toFixed(1), 's, so it costs', (stop.seconds - road.seconds).toFixed(1), 's')
  assert.deepEqual([stop.tire, stop.laps, stop.lane, stop.grass, stop.hinted], ['wet', 1, null, 0, true])
  assert.ok(Math.abs(stop.standing - pitStop.STAND_SECONDS) < 0.1, 'stood ' + stop.standing)
  assert.deepEqual([road.inLane, road.standing, road.tire, road.laps], [false, 0, 'dry', 1])
  assert.ok(Math.abs(nothing.standing - pitStop.CHOOSE_SECONDS) < 0.1 && nothing.tire === 'dry')
})

test('both cars can stand in the pits at once, and nobody crashes there', () => {
  const state = game.create(track)
  game.start(state, track); state.phase = 'race'
  for (const { car, racer, pit: stop } of state.players) {
    Object.assign(car, map.placeAt(track, -60, 8.7), { speed: 20 }); racer.along = track.length - 60; racer.index = map.locate(track, car.x, car.z, -1).index
    stop.lane = { step: 'in', along: -60, offset: 8.7 }
  }
  for (let i = 0; i < 120 * 5; i++) game.step(state, track, game.STEP)
  const [a, b] = state.players
  assert.deepEqual([a.pit.lane?.step, b.pit.lane?.step, a.car.damage, b.car.damage], ['standing', 'standing', 0, 0])
  assert.ok(Math.hypot(a.car.x - b.car.x, a.car.z - b.car.z) > 10)
})

test('an old running game gets the pit lane', () => {
  const state = game.create(track), old = JSON.parse(JSON.stringify(state))
  for (const player of old.players) { delete player.pit.lane; delete player.pit.near }
  const kept = game.repair(game.keep(old, state))
  assert.deepEqual([kept.players[0].pit.lane, kept.players[0].pit.near], [null, false])
})
