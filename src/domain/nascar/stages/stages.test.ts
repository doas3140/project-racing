import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as games from '../../games/api.ts'
import type { Racer } from '../../race/api.ts'
import * as championship from '../../race/championship/api.ts'
import * as stages from './api.ts'

const racer = (laps: number[]): Racer => ({ index: 0, along: 0, laps, lapStart: 0, finished: null, wrongWay: 0, stuck: 0 })

test('a race has three stages, and the last one is the longest', () => {
  assert.deepEqual([stages.ends(10), stages.ends(20)], [[3, 6], [6, 13]])
  assert.deepEqual([0, 2, 3, 6, 10].map(lap => stages.now(lap, 10)), [{ stage: 1, left: 3 }, { stage: 1, left: 1 }, { stage: 2, left: 3 }, { stage: 3, left: 4 }, { stage: 3, left: 0 }])
})

test('who is first at the end of a stage gets 10 points, and the other one 9', () => {
  assert.deepEqual(stages.points([racer([20, 20]), racer([21])], 10), [0, 0])
  assert.deepEqual(stages.points([racer([20, 20, 20]), racer([21, 21])], 10), [10, 9])   // The stage is over as soon as the first one is there
  assert.deepEqual(stages.points([racer([20, 20, 20, 30, 20, 20]), racer([21, 21, 21, 20, 20, 20])], 10), [19, 19])
  assert.deepEqual(stages.over([racer([20, 20, 20]), racer([21, 21, 21])], 10), [{ winner: 0, seconds: 60 }])
})

test('a whole race in a championship gives the points of the race, the stages and the fastest lap', () => {
  const track = games.MAPS.oval.create(), state = game.create(track, 'nascar')
  game.press(state, track, 'watch')
  state.championship = { ...championship.create(), round: games.NAMES.indexOf('nascar') }
  for (let i = 0; i < 120 * 500 && state.phase !== 'results'; i++) game.step(state, track, game.STEP)
  assert.equal(state.phase, 'results')
  const { added } = state.championship
  console.log('points', added, 'stages', stages.points(state.players.map(player => player.racer), 10))
  assert.equal(added[0] + added[1], 55 + 35 + 2 * (10 + 9) + 1)
})
