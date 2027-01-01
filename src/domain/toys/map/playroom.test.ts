import assert from 'node:assert/strict'
import test from 'node:test'
import * as conditions from '../../conditions/api.ts'
import * as driving from '../../driving-physics/api.ts'
import * as cars from '../../driving-physics/car/api.ts'
import * as games from '../../games/api.ts'
import * as map from '../../map/api.ts'
import * as race from '../../race/api.ts'
import * as computer from '../../race/computer-driver/api.ts'
import * as pits from '../../race/pit-stop/api.ts'
import { RULES } from '../api.ts'
import { create } from './playroom.ts'

const track = create()

test('the playroom has one closed lap and room for the grid', () => {
  const { count, length, step, x, z, bend, halfWidth } = track
  assert.equal(track.finish, undefined)
  assert.equal(track.lap, length)
  assert.ok(length >= 900 && length <= 1200)
  for (let i = 0; i < count; i++) {
    const next = (i + 1) % count
    assert.ok(Math.abs(Math.hypot(x[next] - x[i], z[next] - z[i]) - step) < 0.01)
    assert.ok(Math.abs(bend[i]) <= 1 / 22)
    // Nearby points keep going forward. Farther away even the edges stay apart.
    for (let gap = 1; gap <= count / 2; gap++) {
      const j = (i + gap) % count, dx = x[j] - x[i], dz = z[j] - z[i]
      if (gap < 30) assert.ok(dx * track.dx[i] + dz * track.dz[i] > 0)
      else assert.ok(Math.hypot(dx, dz) > 2 * halfWidth + step)
    }
  }
  for (let meters = -60; meters <= 60; meters++) {
    const at = map.placeAt(track, meters)
    assert.ok(Math.abs(at.z - z[0]) < 0.01)
    assert.ok(Math.abs(at.x - x[0] - meters) < 0.01)
  }
})

test('the computer drives a kart for two laps', { skip: !Object.hasOwn(games.KINDS, 'kart') && 'kart is not registered yet' }, () => {
  const { place, racer } = race.lineUp(track, 0), car = cars.create(place.x, place.z, place.heading, RULES.car)
  const driver = computer.create(0.5), pit = pits.create(), now = conditions.create(RULES.climate, () => 0.5)
  const dt = 1 / 120
  for (let i = 1; i <= 120 / dt && racer.finished === null; i++) {
    const seconds = i * dt
    const pedals = computer.drive(driver, { car, racer, pit }, [], 0, null, track, now.road, seconds, dt)
    driving.step([{ car, pedals, near: racer.index, power: 1, autopilot: 0 }], track, now, seconds, dt)
    race.follow(racer, track, car, 2, seconds, dt)
  }
  assert.equal(racer.laps.length, 2)
  assert.ok(racer.finished !== null)
})
