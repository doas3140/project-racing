import type { Series } from '../games/games.ts'

/** Navigation and survival: big trucks from A to B over sand hills. */
export const RULES: Series = { title: 'Dakar', map: 'desert', car: 'truck', autopilot: 0.2, climate: 'desert', choices: ['repair', 'lights'], parts: 5, navigation: true }
