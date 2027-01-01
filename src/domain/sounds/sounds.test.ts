import assert from 'node:assert/strict'
import test from 'node:test'
import { createSounds } from './api.ts'
import { countdownCue, pitch } from './mix.ts'
import type { State } from '../game/api.ts'

test('engines climb, drop on an upshift and cap at the last gear', () => {
  for (const kind of ['formula', 'stock-car', 'truck'] as const) {
    assert.ok(pitch(kind, 10) > pitch(kind, 0))
    assert.equal(pitch(kind, -8), pitch(kind, 8))
    assert.equal(pitch(kind, 100), pitch(kind, 150))
  }
  assert.ok(pitch('formula', 19) < pitch('formula', 18))
  assert.ok(pitch('formula', 10) > pitch('stock-car', 10))
  assert.ok(pitch('stock-car', 10) > pitch('truck', 10))
})

test('one beep per count, a higher start, no false start on hot reload', () => {
  const beep = countdownCue(undefined, 5)
  assert.ok(beep > 0)
  assert.equal(countdownCue(5, 5), 0)
  assert.equal(countdownCue(5, 4), beep)
  assert.ok(countdownCue(1, 0) > beep)
  assert.equal(countdownCue(0, 0), 0)
  assert.equal(countdownCue(undefined, 0), 0)
})

test('the game can run without Web Audio', () => {
  const sounds = createSounds()
  sounds.update({} as State)
  sounds.dispose()
})
