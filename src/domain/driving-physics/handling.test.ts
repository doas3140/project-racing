import test from 'node:test'
import assert from 'node:assert/strict'
import * as cars from './car/api.ts'
import * as help from './driving-help/api.ts'
import * as controller from '../controls/controller/api.ts'

const road = { angle: 0, turn: 0, side: 0 }
const surface = { road, wetness: 0, snow: 0, asphaltTemperature: 32, airTemperature: 20, wind: { x: 0, z: 0 }, onGrass: false, power: 1, autopilot: 0 }
const drive = (steer: number, gas = 0) => ({ steer, gas, brake: 0 })

test('analog stick rejects drift, preserves partial pressure and tracks both triggers', () => {
  const read = (x: number) => controller.pedals({ axes: [x], buttons: Array.from({length: 16}, (_, i) =>
    ({value: i === 6 ? 0.25 : i === 7 ? 0.75 : 0})) } as unknown as Gamepad)
  assert.deepEqual(read(0.08), {steer: 0, gas: 0.75, brake: 0.25})
  assert.equal(read(-1).steer, -1)
  assert.equal(read(1).steer, 1)
  for (let i = 10; i <= 95; i++) {
    assert.ok(read(i/100).steer > read((i-1)/100).steer)
    assert.equal(read(-i/100).steer, -read(i/100).steer)
  }
})

test('the autopilot only steers, and only as much as the player sets', () => {
  const bend = { angle: 0, turn: 0.8, side: 0 }
  const heading = (autopilot: number) => {
    const car = cars.create(0,0,0)
    car.vz = 40
    for (let i=0; i<60; i++) cars.step(car, drive(0), {...surface, road: bend, autopilot}, 1/120)
    assert.equal(car.push, 0)
    return car.heading
  }
  assert.equal(heading(0), 0)
  assert.ok(heading(0.3) > 0.05 && heading(1) > heading(0.3) * 2)
  assert.equal(help.steer(0.7, bend, 40, 0), 0.7)
  assert.equal(help.steer(0.7, { ...bend, angle: 2 }, 40, 1), 0.7)                    // A car that points backwards is steered freely
  assert.ok(help.steer(-1, { ...road }, 40, 1) < -0.3)                               // The player can still pull it to a side
})

test('full steering reverses within 200 ms and settles after release', () => {
  const car = cars.create(0,0,0)
  car.vz = 35
  for (const direction of [1,-1,0]) {
    for (let i=0; i<24; i++) cars.step(car, drive(direction), surface, 1/120)
    assert.equal(car.steer, direction)
    assert.ok(direction ? car.turn * direction < -0.9 : Math.abs(car.turn) < 0.03)
  }
})

test('a light tap brakes hard, and full brakes stop a fast car within a second', () => {
  const brake = (press: number, seconds: number) => {
    const car = cars.create(0,0,0)
    car.vz = 55
    for (let i=0; i<seconds*120; i++) cars.step(car,{steer:0,gas:0,brake:press},surface,1/120)
    return car.speed
  }
  assert.ok(brake(0.3,0.3) < 45)
  assert.ok(brake(1,0.8) < 2)
})

test('lifting tightens a fast corner and the right tires win at each wetness', () => {
  function corner(tire: cars.Car['tire'], wetness: number, gas = 0, snow = 0) {
    const car = cars.create(0,0,0)
    car.vz = 55
    car.tire = tire
    for (let i=0; i<36; i++) cars.step(car,drive(1,gas),{...surface,wetness,snow},1/120)
    return { path: Math.abs(Math.atan2(car.vx, car.vz)), nose: Math.abs(car.heading) }
  }
  assert.ok(corner('dry',0).path > corner('dry',0,1).path)
  const options = ['dry','wet','snow'] as const, roads = [[0,0],[95,0],[95,100]]
  assert.deepEqual(roads.map(([w,s])=>[...options].sort((a,b)=>corner(b,w,0,s).path-corner(a,w,0,s).path)[0]),options)
  // The wrong tires turn the nose almost as much, but the car slides on: a drift
  const right = corner('wet',95), wrong = corner('dry',95)
  assert.ok(wrong.nose > right.nose * 0.85)
  assert.ok(wrong.nose - wrong.path > (right.nose - right.path) * 1.5)
})


