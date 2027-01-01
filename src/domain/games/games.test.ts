import test from 'node:test'
import assert from 'node:assert/strict'
import * as cars from '../driving-physics/car/api.ts'
import type { CarKind } from '../driving-physics/car/kinds/api.ts'

const around = { wetness: 0, snow: 0, asphaltTemperature: 32, airTemperature: 20, wind: { x: 0, z: 0 }, onGrass: false, power: 1, road: { angle: 0, turn: 0, side: 0 }, autopilot: 0 }

test('a stock car is faster at the end, but it speeds up, brakes and turns slower than a formula car', () => {
  const drive = (kind: CarKind, speed: number, pedals: Partial<cars.Pedals>, seconds: number) => {
    const car = cars.create(0, 0, 0, kind)
    car.vz = speed
    for (let i = 0; i < 120 * seconds; i++) cars.step(car, { gas: 0, brake: 0, steer: 0, ...pedals }, around, 1 / 120)
    return car
  }
  const both = (speed: number, pedals: Partial<cars.Pedals>, seconds: number) => [drive('formula', speed, pedals, seconds), drive('stock-car', speed, pedals, seconds)]
  const [a, b] = both(0, { gas: 1 }, 40)
  console.log('top speed: formula', Math.round(a.speed * 3.6), 'stock car', Math.round(b.speed * 3.6), 'km/h')
  assert.ok(b.speed > a.speed)
  const [c, d] = both(0, { gas: 1 }, 2), [e, f] = both(60, { brake: 1 }, 0.5), [g, h] = both(50, { steer: 1 }, 0.5)
  assert.ok(d.speed < c.speed && f.speed > e.speed && Math.abs(h.heading) < Math.abs(g.heading))
})
