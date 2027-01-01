import assert from 'node:assert/strict'
import test from 'node:test'
import * as controller from '../controls/controller/api.ts'
import * as conditions from '../conditions/api.ts'
import * as tires from '../driving-physics/car/tires/api.ts'
import * as map from '../map/api.ts'
import * as map1 from '../formula/map/api.ts'
import * as map2 from '../nascar/map/api.ts'
import * as race from '../race/api.ts'
import * as pitStop from '../race/pit-stop/api.ts'
import * as game from './api.ts'

const track = map1.create(), easy = map2.create()

// Presses keys like a careful player would, so a whole race can be tested without one.
function drive(state: game.State, player: number, care: number, track: map.Track) {
  const { car, racer } = state.players[player], keys = [['KeyW', 'KeyA', 'KeyS', 'KeyD'], ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']][player]
  const goal = map.placeAt(track, racer.along + 6 + car.speed * 0.35, player ? 1.5 : -1.5)
  const turn = Math.atan2(goal.x - car.x, goal.z - car.z) - car.heading, angle = Math.atan2(Math.sin(turn), Math.cos(turn))
  const { road } = state.conditions, hold = 30 * tires.grip(car.tire, road.wetness, road.temperature, road.snow) * care
  const best = [...tires.TIRES].sort((a, b) => tires.grip(b, road.wetness, road.temperature, road.snow) - tires.grip(a, road.wetness, road.temperature, road.snow))[0]
  if (player === 0) pitStop.choose(state.players[player].pit, car, best)
  let allowed = 99
  for (let ahead = 0; ahead < 110; ahead += 4) {
    const bend = Math.abs(track.bend[(racer.index + ahead) % track.count])
    allowed = Math.min(allowed, Math.sqrt(hold / Math.max(bend, 0.001) + 2 * hold * 0.8 * ahead))
  }
  const { held } = state.controls
  held[keys[0]] = car.speed < allowed; held[keys[2]] = car.speed > allowed + 2
  held[keys[1]] = angle > 0.03; held[keys[3]] = angle < -0.03
}

test('the track is one closed road that a car fits on', () => {
  const tightest = 1 / Math.max(...track.bend.map(Math.abs))
  console.log('track', Math.round(track.length), 'm, tightest corner', tightest.toFixed(1), 'm')
  assert.ok(track.length > 1800 && track.length < 3200)
  assert.ok(tightest > track.wall)
})

test('two players can finish a race, and a lap takes about a minute', () => {
  const state = game.create(track)
  game.start(state, track)
  let steps = 0
  const seen = new Set<string>()
  while (state.phase !== 'results' && steps++ < 120 * 900) {
    drive(state, 0, 0.8, track); drive(state, 1, 0.72, track)
    game.step(state, track, game.STEP)
    if (steps % 1200 === 0) seen.add(Math.round(state.conditions.weather.rain) + '/' + Math.round(state.conditions.road.wetness))
    for (const { car } of state.players) assert.ok(Number.isFinite(car.x + car.z + car.speed))
  }
  assert.equal(state.phase, 'results')
  for (const { racer } of state.players) console.log('laps', racer.laps.map(race.showTime).join('  '))
  console.log('rain/wet road:', [...seen].join('  '))
  assert.equal(state.players[0].racer.laps.length, 5)
  const dry = state.players[0].racer.laps[0]
  assert.ok(dry > 45 && dry < 75, 'first lap took ' + dry)
})

test('the oval is wide, only turns left, and stock cars can race on it', () => {
  const tightest = 1 / Math.max(...easy.bend.map(Math.abs)), state = game.create(easy, 'nascar')
  console.log('oval', Math.round(easy.length), 'm, tightest corner', tightest.toFixed(0), 'm')
  assert.ok(tightest > 90 && easy.halfWidth > track.halfWidth)
  assert.ok(Math.min(...easy.bend) > -0.0005)
  assert.ok(state.players.every(({ car, autopilot }) => car.kind === 'stock-car' && autopilot === 0))
  state.totalLaps = 2
  game.start(state, easy)
  for (let steps = 0; state.phase !== 'results' && steps < 120 * 300; steps++) { drive(state, 0, 0.8, easy); drive(state, 1, 0.72, easy); game.step(state, easy, game.STEP) }
  for (const { racer } of state.players) console.log('oval laps', racer.laps.map(race.showTime).join('  '))
  assert.deepEqual(state.players.map(player => player.racer.laps.length), Array(2).fill(4 + state.emergencies.overtime))
})

test('long cars touch at the nose and the tail, and fit side by side', () => {
  const touch = (dx: number, dz: number) => {
    const state = game.create(track), at = map.placeAt(track, 30)
    game.start(state, track); state.phase = 'race'
    const [a, b] = state.players
    const fx = Math.sin(at.heading), fz = Math.cos(at.heading)
    Object.assign(a.car, at, { vx: fx * 5, vz: fz * 5, speed: 5 }); Object.assign(b.car, at, { x: at.x + fx * dz - fz * dx, z: at.z + fz * dz + fx * dx, vx: 0, vz: 0 })
    for (const { car, racer } of [a, b]) racer.index = map.locate(track, car.x, car.z, -1).index
    game.step(state, track, game.STEP)
    return b.car.bump > 0
  }
  assert.deepEqual([touch(0, 4.2), touch(0, 4.7), touch(2.8, 0)], [true, false, false])
})

test('with full autopilot you only need the gas on the easy track, and no autopilot goes straight on', () => {
  const grass = (autopilot: number) => {
    const state = game.create(easy, 'dakar')
    game.start(state, easy)
    state.phase = 'race'
    state.players[0].autopilot = autopilot
    state.controls.held.KeyW = true
    let off = 0
    for (let i = 0; i < 120 * 60; i++) { game.step(state, easy, game.STEP); if (state.players[0].car.onGrass) off++ }
    return off / 7200
  }
  const none = grass(0), full = grass(1)
  console.log('on the grass with only gas: no autopilot', Math.round(none * 100) + '%, full', Math.round(full * 100) + '%')
  assert.ok(full < 0.06 && none > 0.4)
})

test('the right stick moves the autopilot a little, and it stays for the next race', () => {
  const state = game.create(track), hold = (key: string, seconds: number) => { state.controls.held[key] = true; for (let i = 0; i < 120 * seconds; i++) game.step(state, track, game.STEP); state.controls.held[key] = false }
  // In Formula you only steer yourself in the qualifying lap
  const lap = () => { game.begin(state, track); state.phase = 'race' }
  lap()
  hold('KeyE', 3); hold('Comma', 3)
  const now = () => state.players.map(player => Math.round(player.autopilot * 100))
  assert.deepEqual(now(), [80, 40])
  lap()
  assert.deepEqual(now(), [80, 40])
  game.chooseSeries(state, 'nascar'); game.start(state, track)
  assert.deepEqual(now(), [0, 0])
  hold('KeyE', 3); hold('Comma', 3)
  assert.deepEqual(now(), [0, 0])                                            // There the car steers itself, so there is no slider
  const pad = (x: number, y = 0) => ({ axes: [0, 0, x, y], buttons: [] }) as unknown as Gamepad
  assert.deepEqual([controller.slider(pad(-1)), controller.slider(pad(1)), controller.slider(pad(0.2)), controller.slider(pad(0.5, 0.9))], [-1, 1, 0, 0])
})

test('lap 1 keeps regular weather while the forecast already moves', () => {
  const now = conditions.create()
  for (let i = 0; i < 120 * 60; i++) conditions.update(now, false, 1 / 120)
  assert.equal(Math.round(now.weather.rain), 0)
  assert.ok(now.forecast.rain > 15)
  for (let i = 0; i < 120 * 90; i++) conditions.update(now, true, 1 / 120)
  assert.ok(now.road.wetness >= 0 && now.road.wetness <= 100)
})

test('every tire is the best one somewhere', () => {
  const best = (wetness: number, snow = 0) => [...tires.TIRES].sort((a, b) => tires.grip(b, wetness, 30, snow) - tires.grip(a, wetness, 30, snow))[0]
  assert.deepEqual([best(0), best(95), best(95, 90)], ['dry', 'wet', 'snow'])
})

test('the heaviest rain is snow, and the road turns white', () => {
  const now = conditions.create()
  now.weather.rain = now.randomizer.weather.rain = 80
  for (let i = 0; i < 120 * 5; i++) conditions.update(now, false, 1 / 120)
  assert.ok(now.road.snow < 1 && now.forecast.temperature > 0)
  now.weather.rain = now.randomizer.weather.rain = 97
  for (let i = 0; i < 120 * 20; i++) conditions.update(now, false, 1 / 120)
  assert.ok(now.road.snow > 70 && now.forecast.temperature < 0)
})

test('fog lights come on after the pit stop and keep the tires', () => {
  const state = game.create(track)
  game.start(state, track); state.phase = 'race'
  const player = state.players[0]
  pitStop.open(player.pit); pitStop.choose(player.pit, player.car, 'lights')
  for (let i = 0; i < 120 * 3; i++) game.step(state, track, game.STEP)
  assert.deepEqual([player.car.fogLights, player.car.tire], [true, 'dry'])
})

test('a race to watch ends in the menu, and the players drive again', () => {
  const state = game.create(track)
  game.press(state, track, 'watch')
  assert.deepEqual([!!state.qualifying, state.computers.every(Boolean)], [true, true])
  state.phase = 'results'; game.press(state, track, 'play'); assert.ok(state.computers.every(Boolean))
  game.press(state, track, 'openMenu'); game.press(state, track, 'play'); assert.deepEqual(state.computers, [null, null])
})

test('alone, the computer drives the other car, and you have the whole keyboard', () => {
  const state = game.create(track)
  game.press(state, track, 'players1'); game.press(state, track, 'play'); game.start(state, track)
  assert.deepEqual(state.computers.map(Boolean), [false, true])
  state.phase = 'race'; state.controls.held.ArrowUp = true
  for (let i = 0; i < 120 * 4; i++) game.step(state, track, game.STEP)
  assert.ok(state.players.every(({ car }) => car.speed > 15))
  const [you, computer] = state.players; you.racer.finished = state.seconds
  for (let i = 0; i < 120 * 11; i++) game.step(state, track, game.STEP)
  assert.deepEqual([state.phase, computer.racer.finished], ['results', null])           // Nobody waits long for the computer
  game.press(state, track, 'openMenu'); game.press(state, track, 'players2'); game.press(state, track, 'play')
  assert.deepEqual(state.computers, [null, null])
})

test('a controller can use every menu', () => {
  const pad = { index: 0, connected: true, axes: [0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }
  const before = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => [pad] }, configurable: true })
  try {
    const state = game.create(track), look = () => game.update(state, track, 0)
    const press = (button: number) => { pad.buttons[button].pressed = true; look(); look(); pad.buttons[button].pressed = false; look() }
    const push = (x: number, y: number) => { pad.axes = [x, y]; look(); look(); pad.axes = [0, 0]; look() }
    press(0)
    assert.deepEqual([state.controls.seats[0], state.phase], [0, 'menu'])                 // The first press only connects it
    push(0, 1); assert.equal(state.selected, 'players1'); press(0); assert.equal(state.controls.alone, true)
    push(1, 0); press(0); assert.equal(state.controls.alone, false)
    push(0, 1); assert.equal(state.selected, 'championship'); push(1, 0); assert.equal(state.selected, 'watch')
    push(0, 1); assert.equal(state.selected, 'formula')
    push(1, 0); push(1, 0); press(0); assert.equal(state.series, 'dakar')
    push(0, 1); assert.equal(state.selected, 'swap'); push(0, -1)                          // A race from A to B has no laps to choose
    push(1, 0); press(0); assert.equal(state.series, 'nascar')
    push(0, 1); assert.equal(state.selected, 'laps5')
    push(1, 0); press(0); assert.equal(state.totalLaps, 10)
    push(0, 1); press(0); assert.equal(state.players[0].driver, 'polar-bear')
    push(-1, 0); assert.equal(state.selected, 'leave0')
    push(1, 0); assert.equal(state.selected, 'play')
    press(0); assert.deepEqual([state.phase, state.selected], ['countdown', null])
    press(9); assert.deepEqual([state.paused, state.selected], [true, 'resume'])
    press(0); assert.equal(state.paused, false)
    press(9); push(0, 1); press(0); assert.deepEqual([state.wantsFullScreen, state.paused], [true, true])
    push(0, 1); press(0); assert.equal(state.brightness, 0.6)
    push(0, 1); press(0); assert.equal(state.phase, 'menu')
    state.phase = 'results'; state.selected = null; look()
    assert.equal(state.selected, 'play')
    press(0); assert.equal(state.phase, 'countdown')
  } finally { if (before) Object.defineProperty(globalThis, 'navigator', before) }
})

test('new code keeps the old state and only fills in what is missing', () => {
  const kept = game.keep({ a: 1, list: [{ x: 5 }], none: null }, { a: 9, b: 2, list: [{ x: 0, y: 7 }], none: 3 as number | null })
  assert.deepEqual(kept, { a: 1, b: 2, list: [{ x: 5, y: 7 }], none: null })
})
