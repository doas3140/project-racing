import test from 'node:test'
import assert from 'node:assert/strict'
import * as cars from '../car/api.ts'
import * as crashing from './api.ts'

const around = { wetness: 0, snow: 0, asphaltTemperature: 32, airTemperature: 20, wind: { x: 0, z: 0 }, onGrass: false, power: 1, road: { angle: 0, turn: 0, side: 0 }, autopilot: 0 }
const nothing = { gas: 0, brake: 0, steer: 0 }
function meet(a: Partial<cars.Car>, b: Partial<cars.Car>, seconds = 3) {
  const all = [Object.assign(cars.create(0, 0, 0), a), Object.assign(cars.create(0, 0, 0), b)], spun = [false, false]
  for (let i = 0; i < 120 * seconds; i++) {
    for (const car of all) cars.step(car, nothing, around, 1 / 120)
    crashing.crash(all[0], all[1])
    all.forEach((car, k) => { if (car.spinning > 0) spun[k] = true; assert.ok(Number.isFinite(car.x + car.z + car.heading)) })
  }
  return { all, spun }
}

test('ramming someone from behind spins them out, and the attacker drives on', () => {
  const { spun, all } = meet({ vz: 40 }, { z: 6, vz: 28 })
  assert.deepEqual(spun, [false, true])
  assert.ok(Math.abs(all[1].heading) < 0.5)                                  // It spins exactly once and looks forward again
})

test('a hit in the side works, whoever comes first in the list', () => {
  const side = { x: -6, vx: 14, vz: 25, heading: Math.atan2(14, 25) }
  assert.deepEqual(meet(side, { z: 0, vz: 25 }).spun, [true, true].map((_, i) => i === 1))
  assert.deepEqual(meet({ z: 0, vz: 25 }, side).spun, [true, false])
})

test('two cars that drive into each other both spin, and a soft touch does nothing', () => {
  assert.deepEqual(meet({ vz: 25 }, { z: 14, vz: -25, heading: Math.PI }).spun, [true, true])
  assert.deepEqual(meet({ vz: 23 }, { z: 5, vz: 20 }).spun, [false, false])
})

test('after a spin a car is safe for a moment', () => {
  const a = cars.create(0, 0, 0), b = cars.create(0, 3, 0)
  a.vz = 30; b.safe = 1
  crashing.crash(Object.assign(a, { z: 0.8 }), b)
  assert.ok(b.bump > crashing.HARD_HIT && b.spinning === 0)
})
