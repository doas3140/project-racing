import type { Boxes } from '../../race/items/api.ts'

// Most boxes at the back give a boost or slow the leader down.
export const BOXES: Boxes = {
  ahead: { oil: 38, shield: 42, repair: 14, rocket: 5, parachute: 1 },
  behind: { oil: 2, shield: 5, repair: 8, rocket: 55, parachute: 30 },
}
