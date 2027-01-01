import assert from 'node:assert/strict'
import test from 'node:test'
import * as game from '../../game/api.ts'
import * as games from '../../games/api.ts'

for (const name of games.NAMES) test('the computer finishes the race for both players: ' + name, () => {
  const track = games.MAPS[games.SERIES[name].map].create(), wins = [0, 0]
  for (const luck of [[0.2, 0.8], [0.9, 0.35], [0.5, 0.1]]) {
    const state = game.create(track, name)
    game.press(state, track, 'watch')
    state.computers.forEach((driver, i) => { driver!.luck = luck[i] })
    let hits = 0, before = [0, 0], booms = 0
    for (let i = 0; i < 120 * 900 && state.phase !== 'results'; i++) {
      const wrecked = state.players.map(({ car }) => car.wrecked > 0)
      game.step(state, track, game.STEP)
      state.players.forEach(({ car }, k) => { if (car.bump > before[k] + 2) hits++; before[k] = car.bump; if (car.wrecked > 0 && !wrecked[k]) booms++ })
    }
    const times = state.players.map(({ racer }) => racer.finished)
    console.log(name, times.map(time => time?.toFixed(1)).join(' '), 'hits', hits, 'explosions', booms, 'laps', state.players.map(({ racer }) => racer.laps.map(Math.round).join('/')).join(' '))
    assert.ok(times.every(time => time !== null))
    wins[times[0]! < times[1]! ? 0 : 1]++
  }
})
