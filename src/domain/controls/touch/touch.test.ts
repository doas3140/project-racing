import assert from 'node:assert/strict'
import test from 'node:test'
import * as controls from '../api.ts'
import { create, pedals, slider, steerAt } from './touch.ts'

test('the steering pad: nothing in the middle, everything near the edge', () => {
  assert.deepEqual([0, 50, 100].map(x => Math.round(steerAt(x, 0, 100)) + 0), [-1, 0, 1])
  assert.equal(steerAt(54, 0, 100), 0)
  const some = steerAt(70, 0, 100)
  assert.ok(some > 0.2 && some < 0.8)
})

test('the car goes by itself until a finger brakes, or needs the gas button', () => {
  const touch = create()
  assert.deepEqual(pedals(touch), { gas: 1, brake: 0, steer: 0 })
  touch.fingers = { 1: 'brake', 2: 'steer' }; touch.steer = 0.5
  assert.deepEqual(pedals(touch), { gas: 0, brake: 1, steer: 0.5 })
  touch.fingers = {}; touch.ownGas = false
  assert.deepEqual(pedals(touch), { gas: 0, brake: 0, steer: 0 })
  touch.fingers = { 1: 'gas', 2: 'more' }
  assert.deepEqual([pedals(touch).gas, slider(touch)], [1, 1])
})

test('on a phone one person plays by touch, and a controller takes over', () => {
  const state = controls.create()
  assert.equal(controls.using(state, 0), 'keyboard')
  controls.useTouch(state)
  assert.deepEqual([state.alone, controls.using(state, 0), controls.using(state, 1)], [true, 'touch', 'keyboard'])
  state.taps.push('touch:item', 'touch:choice2', 'touch:ready', 'touch:menu')
  assert.ok(controls.itemTapped(state, 0) && !controls.itemTapped(state, 0))
  assert.equal(controls.choice(state, 0), 2)
  assert.ok(controls.readyTapped(state, 0) && controls.menuTapped(state))
  state.seats[0] = 0
  assert.equal(controls.using(state, 0), 'controller')
})
