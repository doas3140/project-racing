import test from 'node:test'
import assert from 'node:assert/strict'
import * as game from '../../../game/api.ts'
import * as map from '../../../map/api.ts'
import * as easyMap from '../../../nascar/map/api.ts'
import * as vibration from './api.ts'

test('a harder hit shakes more and longer, up to a limit', () => {
  const soft = vibration.feel(2), hard = vibration.feel(12), crazy = vibration.feel(500)
  assert.ok(soft.strong < hard.strong && soft.duration < hard.duration)
  assert.ok(crazy.strong <= 1 && crazy.weak <= 1 && crazy.duration <= 700)
})

test('ramming the other car shakes both controllers, and just driving shakes none', () => {
  const shakes = [0, 0], pads = [0, 1].map(index => ({ index, connected: true, axes: [0, 0, 0, 0], buttons: [], vibrationActuator: { playEffect: async () => { shakes[index]++ } } }))
  const real = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => pads }, configurable: true })
  try {
    const track = easyMap.create(), state = game.create(track, 'toys'); state.rivals = []
    game.start(state, track)
    state.phase = 'race'; state.controls.seats = [0, 1]
    const put = (player: number, along: number, speed: number) => {
      const { car, racer } = state.players[player], place = map.placeAt(track, along)
      Object.assign(car, place, { vx: Math.sin(place.heading) * speed, vz: Math.cos(place.heading) * speed, speed })
      racer.index = Math.round(along / track.length * track.count); racer.along = along
    }
    const run = (seconds: number) => { for (let i = 0; i < seconds * 120; i++) game.step(state, track, game.STEP) }
    put(0, 40, 30); put(1, 80, 30)
    run(0.3)
    assert.deepEqual(shakes, [0, 0])
    put(0, 40, 40); put(1, 48, 20)
    run(1)
    assert.ok(shakes[0] > 0 && shakes[1] > 0)
    assert.ok(shakes[0] < 6 && shakes[1] < 6)                                  // One crash is a few shakes, not a hundred
  } finally { if (real) Object.defineProperty(globalThis, 'navigator', real); else Reflect.deleteProperty(globalThis, 'navigator') }
})
