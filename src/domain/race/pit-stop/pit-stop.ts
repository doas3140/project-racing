import * as tires from '../../driving-physics/car/tires/api.ts'

/** How to drive past an emergency: with more power, or slower and safe. Or the side of the road for a restart: the shorter one, or the one with a better run. */
export type Plan = 'push' | 'careful' | 'inside' | 'outside'
/** Tires, fog lights on top of the tires you have, a repaired car, or a plan. Every race has its own choices. */
export type Choice = tires.Tire | 'lights' | 'repair' | Plan
export const CHOICES: readonly Choice[] = ['dry', 'snow', 'wet', 'lights', 'push', 'careful', 'inside', 'outside', 'repair']
const PLAN_POWER: Record<Plan, number> = { push: 1.6, careful: 0.6, inside: 1, outside: 1.15 }
const isPlan = (choice: Choice): choice is Plan => choice in PLAN_POWER

export const CHOOSE_SECONDS = 6, CHANGE_SECONDS = 1.6
/** In a real pit lane the car stands still for this long. */
export const STAND_SECONDS = 3
/** The engine is weak while the crew changes the tires, so changing costs a little time. */
export const POWER_WHILE_CHANGING = 0.35

/** A car in the pit lane. along: meters from the start line, offset: meters to the right of the middle. */
export type Lane = { step: 'in' | 'standing' | 'out', along: number, offset: number }
/** choosing: seconds left to choose. changing: seconds until the crew is done. next: what they are working on. service: new tires and a repair, without a choice.
 * plan: how to drive until the emergency is behind you. lane: null on the road. near: the pit lane comes soon, so the screen can say it. */
export type PitStop = { choosing: number, changing: number, next: Exclude<Choice, Plan> | 'service' | null, plan: Plan | null, lane: Lane | null, near: boolean }
export const create = (): PitStop => ({ choosing: 0, changing: 0, next: null, plan: null, lane: null, near: false })

/** Opens after the start line or before an emergency, while the car drives on. */
export const open = (stop: PitStop) => { stop.choosing = CHOOSE_SECONDS }

/** The crew starts right away, and there is nothing to choose. */
export const service = (stop: PitStop) => { stop.choosing = 0; stop.next = 'service'; stop.changing = STAND_SECONDS }

export function choose(stop: PitStop, now: { tire: tires.Tire, fogLights: boolean, damage: number }, next: Choice) {
  if (stop.choosing <= 0) return
  stop.choosing = 0
  if (isPlan(next)) { stop.plan = next; return }
  if (next === now.tire || (next === 'lights' && now.fogLights) || (next === 'repair' && now.damage === 0)) return       // Keeping what you have costs nothing
  stop.next = next
  stop.changing = stop.lane ? STAND_SECONDS : CHANGE_SECONDS
}

/** Returns what was chosen at the moment it is on the car. */
export function update(stop: PitStop, dt: number) {
  stop.choosing = Math.max(0, stop.choosing - dt)
  if (!stop.next) return null
  stop.changing = Math.max(0, stop.changing - dt)
  if (stop.changing > 0) return null
  const next = stop.next
  stop.next = null
  return next
}

/** The emergency is over, so there is nothing to decide any more. */
export const forget = (stop: PitStop) => { stop.plan = null; stop.choosing = 0 }

export const power = (stop: PitStop) => stop.changing > 0 ? POWER_WHILE_CHANGING : stop.plan ? PLAN_POWER[stop.plan] : 1
