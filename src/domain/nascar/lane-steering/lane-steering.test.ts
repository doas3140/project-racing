import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as map from '../../map/api.ts'
import * as oval from '../map/api.ts'
import * as laneSteering from './api.ts'

const track = oval.create()
/** Player 1 drives alone with the keys. gas: decides from the speed and the perfect speed. */
function drive(seconds: number, gas: (speed: number, perfect: number | null) => number, each: (state: game.State, second: number) => void = () => {}, wear = 0) {
  const state = game.create(track, 'nascar'); game.start(state, track); state.phase = 'race'; state.traffic = []; state.emergencies.wait = Infinity; state.players[1].car.wrecked = 1e9
  const { car, racer, steering } = state.players[0], { held } = state.controls; car.wear = wear
  let worst = 0, wide = 0, boosts = 0, before = 0
  for (let i = 0; i < 120 * seconds; i++) {
    const wish = gas(car.speed, laneSteering.perfectSpeed(steering, car, racer.along, state.conditions.road, track))
    held.KeyW = wish > 0; held.KeyS = wish < 0
    each(state, i / 120); game.step(state, track, game.STEP)
    worst = Math.max(worst, Math.abs(map.locate(track, car.x, car.z, racer.index).offset - (steering.lane ?? 0))); wide = Math.max(wide, steering.wide)
    if (steering.boost > before) boosts++
    before = steering.boost
  }
  return { along: racer.along, worst, wide, boosts, damage: car.damage, offset: map.locate(track, car.x, car.z, racer.index).offset }
}
const perfect = (speed: number, goal: number | null) => goal === null || speed < goal ? 1 : speed > goal * 1.04 ? -1 : 0
const slow = (speed: number, goal: number | null) => perfect(speed, goal && goal * 0.8)

test('the car follows the road by itself, and the stick only chooses the side', () => {
  const alone = drive(40, slow)
  assert.ok(alone.worst < 2 && alone.damage === 0 && alone.boosts === 0)
  const sides = ['KeyA', 'KeyD'].map(key => drive(9, slow, ({ controls: { held } }, second) => { held[key] = second > 1 && second < 3.5 }).offset)
  console.log('stick to the left, then let go:', sides[0].toFixed(1), 'm | to the right:', sides[1].toFixed(1), 'm')
  assert.ok(sides[0] < -7 && sides[1] > 7)
})

test('too fast goes wide, and the perfect speed is the fastest and gives a boost', () => {
  const flat = drive(60, () => 1), best = drive(60, perfect), careful = drive(60, slow)
  console.log('in 60 seconds: full gas', Math.round(flat.along), 'm,', flat.wide.toFixed(0), 'm wide | perfect', Math.round(best.along), 'm, boosts', best.boosts, '| careful', Math.round(careful.along), 'm')
  assert.ok(flat.wide > 5 && flat.boosts === 0)
  assert.ok(best.wide < 1 && best.boosts >= 4 && best.damage === 0)
  assert.ok(best.along > careful.along * 1.05 && best.along > flat.along * 1.05)
})

test('a lane further outside may be faster, and old tires or water must be slower', () => {
  const { players: [{ car }], conditions: { road } } = game.create(track, 'nascar'), speed = (lane: number, wear = 0, wetness = 0) => laneSteering.perfectSpeed({ ...laneSteering.create(), lane }, { ...car, wear }, 250, { ...road, wetness }, track)!
  console.log('perfect speed: inside', Math.round(speed(-9) * 3.6), 'middle', Math.round(speed(0) * 3.6), 'outside', Math.round(speed(9) * 3.6), '| old tires', Math.round(speed(0, 1) * 3.6), '| water', Math.round(speed(0, 0, 75) * 3.6), 'km/h')
  assert.ok(speed(-9) < speed(0) && speed(0) < speed(9) && speed(0, 1) < speed(0) * 0.9 && speed(0, 0, 75) < speed(0) * 0.8)
})

test('only a player who steers into the pits goes there', () => {
  const visits = (wants: boolean) => {
    let inPits = false
    drive(75, perfect, state => { const { pit, racer, steering } = state.players[0]; inPits ||= pit.lane !== null; state.controls.held.KeyD = wants ? pit.near && racer.laps.length > 1 : (steering.lane ?? 0) < 9 }, 0.4)
    return inPits
  }
  assert.deepEqual([visits(true), visits(false)], [true, false])
})
