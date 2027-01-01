import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as map from '../../map/api.ts'
import * as oval from '../map/api.ts'
import * as emergencies from './api.ts'

const track = oval.create()
function begin() { const state = game.create(track, 'nascar'); game.start(state, track); state.phase = 'race'; state.traffic = []; state.emergencies.wait = Infinity; return state }
function put(state: game.State, player: number, along: number, offset: number, speed: number) {
  const { car, racer } = state.players[player], place = map.placeAt(track, along, offset)
  Object.assign(car, place, { speed, vx: Math.sin(place.heading) * speed, vz: Math.cos(place.heading) * speed, turn: 0 })
  Object.assign(racer, { along, index: map.locate(track, place.x, place.z, -1).index })
}
const run = (state: game.State, seconds: number, each = () => {}) => { for (let i = 0; i < 120 * seconds; i++) { game.step(state, track, game.STEP); each() } }

test('the weather stays the same, and after a lap there is nothing to choose', () => {
  const state = begin(); let chose = false
  game.press(state, track, 'watch'); state.phase = 'race'; state.emergencies.wait = state.emergencies.pileUp.pause = Infinity
  run(state, 80, () => { chose ||= state.players.some(({ pit }) => pit.choosing > 0) })
  const { weather, road } = state.conditions
  assert.ok(weather.rain < 1 && weather.fog < 5 && road.wetness < 12)
  assert.ok(state.players[0].racer.laps.length > 0 && !chose)
})

test('there is always a warning first, and time to decide', () => {
  const state = begin(); let least = Infinity, count = 0
  game.press(state, track, 'watch'); state.phase = 'race'
  const stages = ['far', 'far']
  run(state, 150, () => state.players.forEach(({ racer }, i) => {
    const { now, stages: fresh } = state.emergencies
    if (now && fresh[i] === 'warned' && stages[i] !== 'warned') { count++; least = Math.min(least, emergencies.ahead(now, racer.along, track)) }
    stages[i] = fresh[i]
  }))
  console.log('warnings in 150 seconds', count, 'nearest', Math.round(least), 'm')
  assert.ok(count >= 4 && least > 250)
})

test('fuel spins you out, but not when you are careful, slow or on the free side', () => {
  const spun = (offset: number, speed: number, plan: 'push' | 'careful' | null) => {
    const state = begin(); let spin = false
    put(state, 0, 60, offset, speed); put(state, 1, 900, 0, 0)
    state.emergencies.now = emergencies.make('fuel', 90, -1, track); state.emergencies.stages = ['warned', 'far']; state.players[0].pit.plan = plan
    run(state, 2, () => { spin ||= state.players[0].car.spinning > 0 })
    return spin
  }
  assert.deepEqual([spun(-5, 50, null), spun(-5, 50, 'push'), spun(-5, 50, 'careful'), spun(-5, 8, null), spun(6, 50, null)], [true, true, false, false, false])
})

test('a broken car is solid, and being careful saves your car', () => {
  const crash = (plan: 'push' | 'careful' | null) => {
    const state = begin()
    put(state, 1, 900, 0, 0); put(state, 0, 60, -2.6, 60)
    state.emergencies.now = emergencies.make('accident', 90, 0, track); state.emergencies.stages = ['warned', 'far']; state.players[0].pit.plan = plan
    run(state, 1)
    return state.players[0].car
  }
  assert.ok(crash(null).damage > 0.2 && crash(null).speed < 30)
  assert.equal(crash('careful').damage, 0)
})

test('a plan ends behind the emergency', () => {
  const state = begin()
  put(state, 0, 930, 7, 50); put(state, 1, 500, 0, 0)
  state.emergencies.now = emergencies.make('fuel', 950, -1, track); state.emergencies.stages = ['warned', 'far']; state.players[0].pit.plan = 'push'
  run(state, 2.5)
  assert.deepEqual([state.emergencies.stages[0], state.players[0].pit.plan], ['passed', null])
})

test('the packs get past every emergency', () => {
  for (const kind of ['fuel', 'water', 'accident'] as const) for (const side of [-1, 0, 1]) {
    const state = game.create(track, 'nascar'); game.start(state, track); state.phase = 'race'
    for (const { car } of state.players) car.wrecked = 1e9
    state.emergencies.now = emergencies.make(kind, kind === 'water' ? 420 : 700, side, track); state.emergencies.seconds = -1e9
    const before = state.traffic.map(({ racer }) => racer.along); let spins = 0
    const was = state.traffic.map(() => false)
    run(state, 60, () => state.traffic.forEach(({ car }, i) => { if (car.spinning > 0 && !was[i]) spins++; was[i] = car.spinning > 0 }))
    const driven = state.traffic.map(({ racer }, i) => Math.round(racer.along - before[i]))
    console.log(kind, side, 'packs drove', driven.join(' '), 'm, spins', spins)
    assert.ok(Math.min(...driven) > 1200)
  }
})

test('after an accident the pace car brings everybody together, and then the race goes on', () => {
  const state = begin()
  put(state, 0, 700, 3, 70); put(state, 1, 420, -3, 70)
  state.emergencies.now = emergencies.make('accident', 600, 1, track); state.emergencies.stages = ['warned', 'warned']
  const drivers = [0, 1].map(() => ({ luck: 0.5, lane: 0 })); state.computers = drivers
  let least = Infinity, slowest = Infinity, chose = false, led = 0, together = Infinity
  for (let i = 0; i < 120 * 60 && !(led && !state.emergencies.paceCar); i++) {
    const [first, second] = state.players
    game.step(state, track, game.STEP)
    const { paceCar } = state.emergencies
    if (!paceCar) continue
    led += game.STEP; chose ||= first.pit.plan !== null
    if (paceCar.green !== null) { together = Math.min(together, Math.abs(first.racer.along - second.racer.along)); continue }
    least = Math.min(least, paceCar.along - Math.max(first.racer.along, second.racer.along)); if (paceCar.seconds > 7) slowest = Math.min(slowest, first.car.speed)
  }
  console.log('pace car for', led.toFixed(0), 's, nearest', least.toFixed(0), 'm, leader at', Math.round(slowest * 3.6), 'km/h, gap at the restart', Math.round(together), 'm')
  assert.ok(led > 9 && least > 5 && slowest < 40 && chose && together < 150)
  assert.equal(state.players[0].pit.plan, null)
})

test('behind the pace car nobody can pass another car, not even with full gas', () => {
  const passes: string[] = [], apart = (from: number, to: number) => { const meters = (((to - from) % track.length) + track.length) % track.length; return meters > track.length / 2 ? meters - track.length : meters }
  let led = 0
  for (let run = 0; run < 8; run++) {
    const state = game.create(track, 'nascar'), { held } = state.controls; game.start(state, track); state.phase = 'race'; state.emergencies.wait = Infinity
    held.KeyW = held.ArrowUp = true
    for (let i = 0; i < 120 * (8 + run * 3); i++) game.step(state, track, game.STEP)
    state.emergencies.now = emergencies.make('accident', (state.players[0].racer.along - 30) % track.length, 1, track); state.emergencies.stages = ['passed', 'passed']
    const inFront = new Map<string, boolean>()
    for (let i = 0; i < 120 * 25; i++) {
      if (i > 120 * 4) held.ArrowUp = i % 400 < 200                          // One of them stops and goes
      game.step(state, track, game.STEP)
      const { paceCar } = state.emergencies
      if (!paceCar || paceCar.green !== null || paceCar.seconds < 1.5) { inFront.clear(); continue }   // Nobody can brake at once
      led++
      const others = [...state.traffic, ...state.players].filter(({ car }) => car.wrecked === 0 && car.spinning === 0 && car.safe === 0 && car.speed > 15)               // A car that just crashed may be passed
      state.players.forEach((player, p) => [{ along: paceCar.along }, ...[...state.players, ...state.traffic].map(other => others.includes(other) ? other.racer : null)].forEach((other, k) => {
        const key = p + ':' + k, meters = other && !player.pit.lane ? apart(player.racer.along, other.along) : 99
        if (Math.abs(meters) > 60) inFront.delete(key)
        else if (meters > 3) inFront.set(key, true)
        else if (meters < -5 && inFront.get(key)) { passes.push('run ' + run + ': player ' + (p + 1) + ' passed ' + k); inFront.set(key, false) }
      }))
    }
  }
  console.log('seconds behind the pace car', Math.round(led / 120), 'forbidden passes', passes.length)
  assert.ok(led > 120 * 40)
  assert.deepEqual(passes, [])
})
