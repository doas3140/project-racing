import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as oval from '../map/api.ts'
import * as tireWear from './api.ts'

const track = oval.create()

/** Two computers race without emergencies. stops: whether each of them may go to the pits. */
function race(stops: [boolean, boolean], laps = 5) {
  const state = game.create(track, 'nascar'); state.totalLaps = laps
  game.press(state, track, 'watch'); state.emergencies.wait = Infinity; state.traffic = []
  state.computers.forEach(driver => { driver!.luck = 0.5 })
  const log = state.players.map(() => ({ stoppedOnLap: [] as number[], most: 0, left: [] as string[] }))
  for (let i = 0; i < 120 * 900 && state.phase !== 'results'; i++) {
    const before = state.players.map(({ car, racer }) => [car.wear, racer.laps.length])
    state.players.forEach(({ pit }, k) => { if (!stops[k]) pit.near = false })
    game.step(state, track, game.STEP)
    state.players.forEach(({ car, racer }, k) => {
      if (before[k][0] > 0.2 && car.wear === 0) log[k].stoppedOnLap.push(racer.laps.length + 1)
      if (racer.laps.length > before[k][1]) log[k].left.push(tireWear.lapsLeft(car).toFixed(1))
      if (racer.finished === null) log[k].most = Math.max(log[k].most, car.wear)
    })
  }
  return log.map((entry, k) => ({ ...entry, seconds: state.players[k].racer.finished!, laps: state.players[k].racer.laps.map(Math.round).join('/') }))
}

test('a stop in the middle of the race is much faster than a burst tire', () => {
  const [stops, never] = race([true, false])
  console.log('one stop', stops.seconds.toFixed(1), 's', stops.laps, 'on lap', stops.stoppedOnLap.join(), '| never', never.seconds.toFixed(1), 's', never.laps, '| laps left after each lap', never.left.join(' '))
  assert.equal(stops.stoppedOnLap.length, 1)
  assert.ok(stops.stoppedOnLap[0] >= 5 && stops.stoppedOnLap[0] <= 7)
  assert.ok(never.stoppedOnLap.length === 0 && never.most === 1)
  assert.ok(stops.seconds < never.seconds - 20)
})

test('a long race needs more stops', () => {
  const [a, b] = race([true, true], 10)
  console.log('20 laps, stops on laps', a.stoppedOnLap.join(), '|', b.stoppedOnLap.join())
  assert.ok(a.stoppedOnLap.length >= 2 && a.stoppedOnLap.length <= 4)
})

test('the crew does everything without a choice, and nobody is taken in with new tires', () => {
  const drive = (wear: number, damage: number) => {
    const state = game.create(track, 'nascar'); game.start(state, track); state.phase = 'race'; state.traffic = []; state.emergencies.wait = Infinity
    const { car, racer, pit } = state.players[0], i = Math.round((track.length - 88) / track.step)
    Object.assign(car, { x: track.x[i] - track.dz[i] * 12, z: track.z[i] + track.dx[i] * 12, heading: Math.atan2(track.dx[i], track.dz[i]), vx: track.dx[i] * 60, vz: track.dz[i] * 60, speed: 60, wear, damage })
    Object.assign(racer, { index: i, along: i * track.step }); state.players[0].steering.lane = track.halfWidth + 1.5      // It steers into the pits
    let inLane = false, chose = false
    for (let k = 0; k < 120 * 12; k++) { game.step(state, track, game.STEP); inLane ||= pit.lane !== null; chose ||= pit.choosing > 0 }
    return { inLane, chose, lane: pit.lane, wear: car.wear, damage: car.damage }
  }
  const old = drive(0.7, 0.4), fresh = drive(0.1, 0)
  assert.ok(old.inLane && !old.chose && old.lane === null && old.wear < 0.1 && old.damage === 0)
  assert.equal(fresh.inLane, false)
})

test('a worn out tire bursts, and then the car can only crawl into the pits for new ones', () => {
  const state = game.create(track, 'nascar'); game.start(state, track); state.phase = 'race'; state.traffic = []; state.emergencies.wait = Infinity; state.players[1].car.wrecked = 1e9
  const { car, racer, pit } = state.players[0]; car.wear = 0.97; state.controls.held.KeyW = true
  let bang = 0, fastest = 0, since = 0, crew = 0
  for (let i = 0; i < 120 * 90 && !crew; i++) {
    game.step(state, track, game.STEP)
    if (tireWear.isBurst(car)) { since += game.STEP; bang = Math.max(bang, car.bump); if (since > 3) fastest = Math.max(fastest, car.speed) }
    else if (since) crew = since
  }
  console.log('burst tire: at most', Math.round(fastest * 3.6), 'km/h, new tires after', crew.toFixed(0), 's, on lap', racer.laps.length + 1)
  assert.ok(bang > 10 && fastest < 30 && crew > 5 && crew < 60)
  assert.ok(car.wear === 0 && pit.lane !== null)
})

test('the computer almost always stops before its tires burst', () => {
  let all = 0
  for (const luck of [0, 0.2, 0.3, 0.5, 0.7, 1]) {
    const state = game.create(track, 'nascar'); game.press(state, track, 'watch'); state.computers.forEach(driver => { driver!.luck = luck })
    let bursts = 0
    for (let i = 0; i < 120 * 400 && state.phase !== 'results'; i++) { const before = state.players.map(({ car }) => car.wear); game.step(state, track, game.STEP); state.players.forEach(({ car }, k) => { if (before[k] < 1 && car.wear >= 1) bursts++ }) }
    console.log('computer with luck', luck, 'bursts', bursts)
    all += bursts
  }
  assert.ok(all <= 2, all + ' of 12 burst')                                  // Sometimes another car is in the way to the pits
})
