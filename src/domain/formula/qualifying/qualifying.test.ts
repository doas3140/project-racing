import assert from 'node:assert/strict'
import test from 'node:test'
import * as conditions from '../../conditions/api.ts'
import { BOARD_SECONDS, create, order, slots, update } from './qualifying.ts'

const session = () => create(10, conditions.create('steady', () => 0.5).road, () => 0.5)

test('fastest first, missing time last and one slot each', () => {
  const lap = session()
  lap.times[1] = (lap.field[0] + lap.field[1]) / 2
  const grid = slots(lap)
  assert.deepEqual(order(lap).map(row => row.who), [2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0])
  assert.deepEqual(grid.slice(0, 3), [11, 1, 0])
  assert.deepEqual(grid.toSorted((a, b) => a - b), Array.from({ length: 12 }, (_, i) => i))
})

test('the board opens when both finish and ends after seven seconds', () => {
  const lap = session()
  lap.times = [61, 64]
  assert.equal(update(lap, 70, false, 1), false)
  assert.equal(lap.board, BOARD_SECONDS)
  assert.equal(update(lap, 76, false, 6), false)
  assert.equal(update(lap, 77, false, 1), true)
})

test('the wait ends even with no times and the board can be skipped', () => {
  const lap = session()
  update(lap, 131, false, 1)
  assert.equal(lap.board, BOARD_SECONDS)
  assert.ok(update(lap, 132, true, 1))
})
