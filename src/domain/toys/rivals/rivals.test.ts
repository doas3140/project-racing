import assert from 'node:assert/strict'
import test from 'node:test'
import { InstancedMesh } from 'three'
import * as conditions from '../../conditions/api.ts'
import * as drivingPhysics from '../../driving-physics/api.ts'
import * as cars from '../../driving-physics/car/api.ts'
import * as map from '../../map/api.ts'
import * as race from '../../race/api.ts'
import * as computer from '../../race/computer-driver/api.ts'
import * as items from '../../race/items/api.ts'
import * as pits from '../../race/pit-stop/api.ts'
import { BOXES } from '../boxes/api.ts'
import * as playroom from '../map/api.ts'
import * as toys from './api.ts'

const track = playroom.create(), slots = [2, 3, 4, 5, 6, 7], dt = 1 / 120

test('six wind-up toys and two drivers finish three laps with boxes and oil', t => {
  t.mock.method(Math, 'random', () => 0.5)
  let seed = 0
  const rivals = toys.create(track, slots, () => ++seed / 7)
  const players = [0, 1].map(i => {
    const { place, racer } = race.lineUp(track, i)
    return { car: cars.create(place.x, place.z, place.heading, 'kart'), racer, pocket: items.createPocket(), pit: pits.create(), driver: computer.create(0.5) }
  })
  const all = [...players, ...rivals], everyone = all.map(driver => driver.car)
  const now = conditions.create('steady'), road = items.create(), stalled = all.map(() => 0)
  const used = rivals.map(() => 0)
  const passed = new Set<string>(), touched = new Set<string>()
  const slicks: items.Oil[] = []
  for (let step = 1; step <= 180 / dt && all.some(driver => driver.racer.finished === null); step++) {
    const seconds = step * dt, wrecks = rivals.map(({ car }) => !!car.wrecked)
    conditions.update(now, players.some(player => player.racer.laps.length > 0), dt)
    const meters = players.map(player => player.racer.along)
    drivingPhysics.step([...players.map(player => ({
      car: player.car, near: player.racer.index, power: 1, autopilot: 0, ghost: player.racer.finished !== null,
      pedals: computer.drive(player.driver, player, everyone.filter(car => car !== player.car), 0, null, track, now.road, seconds, dt),
    })), ...rivals.map(rival => ({
      car: rival.car, near: rival.racer.index, power: toys.power(rival), autopilot: 0, ghost: rival.racer.finished !== null,
      pedals: toys.pedals(rival, everyone, meters, road, track, dt),
    }))], track, now, seconds, dt)
    toys.update(rivals, wrecks, everyone, track, 3, seconds, dt)
    for (const oil of road.oils) {
      if (!slicks.includes(oil)) slicks.push(oil)
      rivals.forEach(({ car }, i) => {
        const distance = Math.hypot(car.x - oil.x, car.z - oil.z), pair = i + '/' + slicks.indexOf(oil)
        if (distance < track.halfWidth) passed.add(pair)
        if (distance < 2.7) touched.add(pair)
      })
    }
    items.update(road, all.map(({ car, pocket, racer }, i) => ({ car, pocket, lead: i < 2 ? racer.along - meters[1 - i] : 0, plays: i < 2 && racer.finished === null })), everyone, track, dt, BOXES)
    const held = rivals.map(rival => rival.pocket.holding)
    toys.useItems(rivals, road, players, track, dt)
    rivals.forEach(({ pocket }, i) => { if (held[i] && !pocket.holding) used[i]++ })
    for (const { car, racer } of players) race.follow(racer, track, car, 3, seconds, dt)
    all.forEach(({ car, racer }, i) => {
      const forward = car.vx * track.dx[racer.index] + car.vz * track.dz[racer.index]
      stalled[i] = forward < 2 && racer.finished === null ? stalled[i] + dt : 0
      assert.ok(stalled[i] < 8)
    })
    // Lay a slick across each toy's path on the long straight.
    if (step === 1) for (const lane of [-3, 3]) {
      const { x, z } = map.placeAt(track, 55, lane)
      road.oils.push({ x, z, y: 0, left: items.OIL_SECONDS })
    }
  }
  t.diagnostic(`Finish times in seconds ${all.map(driver => driver.racer.finished?.toFixed(1)).join(', ')}`)
  t.diagnostic(`Items used ${used.join(', ')}. Oil contacts ${touched.size} of ${passed.size}.`)
  assert.ok(all.every(driver => driver.racer.laps.length === 3))
  assert.ok(rivals.every((rival, i) => rival.boxes && used[i]))
  assert.ok(passed.size >= toys.COUNT)
  assert.ok(touched.size < passed.size / 2)
})

test('a toy steers around oil in its lane', () => {
  const rival = toys.create(track, slots, () => 0.5)[0], { car, racer } = rival
  const road = items.create(), now = conditions.create('steady', () => 0.5)
  const oil = { ...map.placeAt(track, 55, 4), y: 0, left: items.OIL_SECONDS }
  road.oils.push(oil)
  for (let step = 1; step <= 8 / dt && racer.along < 60; step++) {
    const pedals = toys.pedals(rival, [car], [0, 0], road, track, dt)
    drivingPhysics.step([{ car, pedals, near: racer.index, power: 1, autopilot: 0 }], track, now, step * dt, dt)
    race.follow(racer, track, car, 3, step * dt, dt)
    assert.ok(Math.hypot(car.x - oil.x, car.z - oil.z) > 2.7)
  }
  assert.ok(racer.along >= 60)
})

test('a saved toy picks the same surprise and waits before using it', () => {
  const rival = toys.create(track, slots, () => 0.3)[0]
  const { x, y, z } = items.spots(track)[0]
  Object.assign(rival.car, { x, y, z })
  const saved = structuredClone(rival), road = items.create()
  toys.useItems([rival], road, [], track, dt)
  toys.useItems([saved], items.create(), [], track, dt)
  assert.deepEqual(rival, saved)
  assert.ok(rival.pocket.holding)
  assert.equal(road.taken[0], items.BOX_SECONDS)
  assert.ok(rival.wait >= 1 && rival.wait <= 4)
})

test('after a pause the parachute goes to the closest kart ahead across the line', () => {
  const [me, far, near, behind] = toys.create(track, slots, () => 0.5)
  me.racer.along = track.length - 2
  far.racer.along = 20
  near.racer.along = 3
  behind.racer.along = -3
  me.pocket.holding = 'parachute'
  me.wait = 2
  const road = items.create(), use = () => toys.useItems([me, far], road, [behind, near], track, 1)
  use()
  assert.equal(me.pocket.holding, 'parachute')
  use()
  assert.equal(me.pocket.holding, null)
  assert.equal(near.pocket.parachute, items.PARACHUTE_SECONDS)
  assert.equal(far.pocket.parachute + behind.pocket.parachute, 0)
})

test('wrecked and stuck toys come back clear of other karts', () => {
  const rivals = toys.create(track, slots, () => 0.5), everyone = rivals.map(rival => rival.car)
  rivals[0].car.damage = 1
  rivals[1].racer.stuck = 2.5
  toys.update(rivals, rivals.map((_, i) => i === 0), everyone, track, 3, 10, dt)
  for (const { car, racer } of rivals.slice(0, 2)) {
    assert.ok(car.speed > 0)
    assert.equal(car.damage + racer.stuck, 0)
    assert.ok(everyone.every(other => other === car || Math.hypot(car.x - other.x, car.z - other.z) >= 10))
  }
})

test('a new model gets the same pose and all three effects on its first frame', () => {
  const rivals = toys.create(track, slots, () => 0.5)
  const model = toys.createRivals(), fresh = toys.createRivals()
  model.update(rivals, 0, { seconds: 0, night: 0, dt })
  for (const { car, pocket, racer } of rivals) {
    Object.assign(pocket, { rocket: 1, shield: 2, parachute: 3 })
    car.wheelTurn = 1
    racer.along += 45
  }
  const saved = structuredClone(rivals)
  function frame(view: typeof model) {
    view.update(rivals, dt / 2, { seconds: 22, night: 0.4, dt })
    return view.root.children.map(mesh => {
      assert.ok(mesh instanceof InstancedMesh && mesh.count > 0 && mesh.count <= mesh.instanceMatrix.count)
      const poses = mesh.instanceMatrix.array.slice(0, mesh.count * 16)
      assert.ok(poses.every(Number.isFinite))
      return [poses, mesh.instanceColor!.array.slice(0, mesh.count * 3)]
    })
  }
  assert.deepEqual(frame(model), frame(fresh))
  assert.deepEqual(rivals, saved)
})
