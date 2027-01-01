import type { Series } from '../games/games.ts'
import type { Boxes } from '../race/items/api.ts'

// You crash a lot here, so a box can fix your car. The one behind gets more to catch up with.
const BOXES: Boxes = {
  ahead: { oil: 0.3, repair: 0.35, rocket: 0.1, parachute: 0.25 },
  behind: { oil: 0.1, repair: 0.2, rocket: 0.4, parachute: 0.3 },
}

/** The pack and contact: heavy cars on an oval, with computer cars all around. The weather stays the same. Emergencies on the track make you decide. */
export const RULES: Series = { title: 'NASCAR', map: 'oval', car: 'stock-car', autopilot: 0, climate: 'steady', choices: ['push', 'careful', 'repair'], lapsTimes: 2, traffic: true, boxes: BOXES }
