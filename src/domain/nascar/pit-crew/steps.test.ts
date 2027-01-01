import assert from 'node:assert/strict'
import test from 'node:test'
import * as stops from '../../race/pit-stop/api.ts'
import { job, run } from './steps.ts'

test('the crew runs to its own box, changes the wheels and waves the car off', () => {
  const pit = stops.create(), box = 36
  assert.equal(job(pit, box), 'wait')
  pit.lane = { step: 'in', along: box - 25, offset: 13 }
  assert.equal(job(pit, box), 'run')
  assert.ok(run(pit, box) > 0 && run(pit, box) < 1)
  pit.lane.along = box
  pit.lane.step = 'standing'
  stops.service(pit)
  for (const action of ['loosen', 'remove', 'fit', 'tighten']) {
    assert.equal(job(pit, box), action)
    assert.equal(run(pit, box), 1)
    stops.update(pit, stops.STAND_SECONDS / 4)
  }
  assert.equal(job(pit, box), 'cheer')
  pit.lane.step = 'out'
  pit.lane.along += 4
  assert.equal(job(pit, box), 'cheer')
  pit.lane.along += 40
  assert.equal(job(pit, box), 'wait')
})
