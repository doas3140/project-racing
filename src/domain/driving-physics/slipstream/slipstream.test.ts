import assert from 'node:assert/strict'
import test from 'node:test'
import * as cars from '../car/api.ts'
import * as slipstream from './api.ts'

test('close behind another car there is less wind, but not next to it or far away', () => {
  const at = (x: number, z: number, speed = 70) => Object.assign(cars.create(x, z, 0, 'stock-car'), { speed, vz: speed }), me = at(0, 0)
  const share = (x: number, z: number, speed?: number) => slipstream.behind(me, [me, at(x, z, speed)])
  assert.ok(share(0, 10) > 0.95 && share(0, 25) > 0.2 && share(0, 25) < 0.8)
  assert.deepEqual([share(0, 45), share(4, 10), share(0, -10), share(0, 10, 5)], [0, 0, 0, 0])
})

test('the slipstream makes a car clearly faster', () => {
  const around = { wetness: 0, snow: 0, asphaltTemperature: 32, airTemperature: 20, wind: { x: 0, z: 0 }, onGrass: false, power: 1, road: { angle: 0, turn: 0, side: 0 }, autopilot: 0 }
  const fastest = (share: number) => { const car = Object.assign(cars.create(0, 0, 0, 'stock-car'), { vz: 80 }); for (let i = 0; i < 120 * 6; i++) { car.slipstream = share; cars.step(car, { gas: 1, brake: 0, steer: 0 }, around, 1 / 120) } return Math.round(car.speed * 3.6) }
  console.log('stock car alone', fastest(0), 'km/h, in the slipstream', fastest(1), 'km/h')
  assert.ok(fastest(1) > fastest(0) + 20)
})
