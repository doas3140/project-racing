import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as games from '../../games/api.ts'
import type { Racer } from '../api.ts'
import * as championship from './api.ts'

const racer = (finished: number, laps: number[]): Racer => ({ index: 0, along: 0, laps, lapStart: 0, finished, wrongWay: 0, stuck: 0 })

test('the last race counts double, and the leader can still change there', () => {
  const now = championship.create(), red = [racer(100, [50, 50]), racer(101, [51, 50.5])], blue = [red[1], red[0]]
  championship.addRace(now, red); championship.nextRace(now)
  championship.addRace(now, red); championship.nextRace(now)
  assert.deepEqual([now.points, championship.leader(now), championship.isOver(now)], [[112, 70], 0, false])
  championship.addRace(now, blue)
  assert.deepEqual([now.points, championship.isOver(now)], [[182, 182], true])
  assert.equal(championship.leader(now), 1)                                    // The same points, so the last race decides
})

test('a championship goes through all races and ends in the menu', () => {
  const state = game.create(games.MAPS.circuit.create())
  const track = () => games.MAPS[games.SERIES[state.series].map].create()
  game.press(state, track(), 'championship')
  for (const name of games.CHAMPIONSHIP) {
    const here = track()
    if (state.series === 'formula') { assert.ok(state.qualifying); game.start(state, here) }
    else game.arrive(state, here)
    assert.deepEqual([state.phase, state.series], ['countdown', name])
    state.phase = 'race'; state.seconds = 200
    state.players.forEach(({ racer }, i) => { racer.finished = 100 + i; racer.laps = [100 + i] })
    game.step(state, here, game.STEP)
    assert.equal(state.phase, 'results')
    if (name !== games.CHAMPIONSHIP.at(-1)) game.press(state, here, 'next')
  }
  assert.ok(championship.isOver(state.championship!))
  game.press(state, track(), 'openMenu')
  assert.equal(state.championship, null)
})
