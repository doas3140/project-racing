import type { Series } from '../games/api.ts'
import { BOXES } from './boxes/api.ts'

export const RULES: Series = {
  title: 'Toys', map: 'playroom', car: 'kart',
  autopilot: 0.7, climate: 'steady', choices: [], boxes: BOXES,
}
