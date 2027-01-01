import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as games from '../../games/api.ts'
import * as oval from '../map/api.ts'
import { flag } from './flag.ts'

test('the first player on the last lap gets white, even in overtime', () => {
  const state = game.create(oval.create(), 'nascar')
  const show = () => flag(state, games.raceLaps(state))
  assert.equal(show(), 'green')
  const leader = state.players[1].racer
  leader.laps.length = games.raceLaps(state) - 1
  assert.equal(show(), 'white')
  state.emergencies.overtime = 2
  assert.equal(show(), 'green')
  leader.laps.length += 2
  assert.equal(show(), 'white')
  state.emergencies.pileUp.seconds = 0
  assert.equal(show(), 'yellow')
  leader.finished = 123
  assert.equal(show(), 'checkered')
})

test('yellow behind the pace car, green the moment it lets go', () => {
  const state = game.create(oval.create(), 'nascar')
  state.emergencies.paceCar = { along: 10, speed: 20, offset: 0, leader: 1, seconds: 5, green: null }
  assert.equal(flag(state, 10), 'yellow')
  state.emergencies.paceCar.green = 0
  assert.equal(flag(state, 10), 'green')
})
