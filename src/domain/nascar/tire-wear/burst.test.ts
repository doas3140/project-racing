import assert from 'node:assert/strict'
import test from 'node:test'
import * as cars from '../../driving-physics/car/api.ts'
import * as oval from '../map/api.ts'
import * as wear from './api.ts'

test('rubber flies once, even if a flat car gets hit again', () => {
  const track = oval.create(), car: wear.StockCar = cars.create(0, 0, 0, 'stock-car')
  car.speed = 40
  car.wear = 0.99999
  wear.update(car, track, 0.01)
  assert.equal(car.burstSeconds, 0)
  wear.update(car, track, 0.2)
  assert.equal(car.burstSeconds, 0.2)
  wear.update(car, track, 1)
  car.bump = 15
  wear.update(car, track, 0.01)
  assert.equal(car.burstSeconds, undefined)
})
