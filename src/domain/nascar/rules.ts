import type { Series } from '../games/games.ts'

/** The pack and contact: heavy cars on an oval, with computer cars all around. The weather stays the same. Emergencies on the track make you decide. */
export const RULES: Series = { title: 'NASCAR', map: 'oval', car: 'stock-car', autopilot: 0, climate: 'steady', choices: ['push', 'careful', 'repair'], lapsTimes: 2, traffic: true }
