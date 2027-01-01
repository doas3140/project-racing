import assert from 'node:assert/strict'
import test from 'node:test'
import * as cars from '../../../driving-physics/car/api.ts'
import * as drivingPhysics from '../../../driving-physics/api.ts'
import * as conditions from '../../../conditions/api.ts'
import * as map from '../../../map/api.ts'
import * as desert from '../api.ts'
import { scenery } from '../scenery.ts'
import * as map3 from './api.ts'

const track = map3.create(), weather = conditions.create('desert')
function drive(at: { x: number, z: number, heading: number }, speed: number, seconds: number, each: (car: cars.Car) => void = () => {}) {
  const car = Object.assign(cars.create(at.x, at.z, at.heading, 'truck'), { y: track.ground!(at.x, at.z), vx: Math.sin(at.heading) * speed, vz: Math.cos(at.heading) * speed, speed })
  let near = map.locate(track, at.x, at.z, -1).index
  for (let i = 0; i < 120 * seconds; i++) { drivingPhysics.step([{ car, pedals: { gas: 1, brake: 0, steer: 0 }, near, power: 1, autopilot: 0 }], track, weather, i / 120, 1 / 120); near = map.locate(track, car.x, car.z, near).index; each(car) }
  return car
}

test('every ramp makes a fast truck fly', () => {
  for (const { along, offset } of desert.ramps(track)) {
    let air = 0, high = 0
    drive(map.placeAt(track, along - 12, offset), 45, 3, car => { air = Math.max(air, car.air); high = Math.max(high, car.y - track.ground!(car.x, car.z)) })
    console.log('ramp at', along, 'in the air', air.toFixed(1), 's, height', high.toFixed(1), 'm')
    assert.ok(air > 0.6 && air < 3)
  }
})

test('a rock stops and breaks a truck, and there is always room to pass', () => {
  const rock = track.rocks!.find(({ shortcut }) => shortcut === null)!, at = map.placeAt(track, rock.along - 15, rock.offset)
  const car = drive(at, 35, 0.6)
  assert.ok(car.damage > 0.1)
  for (const { radius, offset, shortcut } of track.rocks!) { const half = shortcut === null ? track.halfWidth : track.shortcuts![shortcut].halfWidth; assert.ok(half + Math.abs(offset) - radius > 5, 'room ' + (half + Math.abs(offset) - radius)) }
})

test('a truck cannot drive through anything beside the way', () => {
  const { rocks, palms, camels, tents } = scenery(track), stopped = ({ x, z }: { x: number, z: number }) => {
    let nearest = Infinity
    const car = drive({ x: x - 12, z, heading: Math.PI / 2 }, 30, 0.8, now => { nearest = Math.min(nearest, Math.hypot(now.x - x, now.z - z)) })
    return car.damage > 0.1 && nearest > 1
  }
  // Some stand so close together that another one is hit first, or behind a hill that the truck jumps from
  for (const [name, spots] of Object.entries({ big: rocks.filter(({ scale }) => scale[0] > 1.8), palms, camels, tents })) {
    const share = spots.filter(stopped).length / spots.length
    console.log(name, spots.length, 'stop a truck:', Math.round(share * 100) + '%')
    assert.ok(share > 0.85, name)
  }
  const inTheWay = track.solids!.filter(({ x, z, radius }) => Math.abs(map.locate(track, x, z, -1).offset) - radius < track.halfWidth)
  assert.equal(inTheWay.length, 0)
})

test('shortcuts are really shorter', () => {
  for (const { from, to, length } of track.shortcuts!) assert.ok(to - from - length > 30)
  assert.equal(map.inShortcut(track, map.placeOnShortcut(track.shortcuts![0], 100, 3)), true)
  assert.equal(map.inShortcut(track, map.placeOnShortcut(track.shortcuts![0], 100, 12)), false)
})
