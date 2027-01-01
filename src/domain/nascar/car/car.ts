import type { Driving, Size, View, Wheels } from '../../driving-physics/car/kinds/kinds.ts'

/** Heavy and very fast. It speeds up, brakes and turns slower than a formula car. */
export const DRIVING: Driving = { mass: 1200, power: 840_000, bestPush: 12, bestBrakes: 48, tireGrip: 2.7, fastestTurn: 1.05, soft: 1, wing: 'spoiler' }
/** The driver sits low, under the roof. */
export const COCKPIT = { size: 0.72, down: 0.14, back: 0.2 }
export const SIZE: Size = { radius: 1.3, reach: 0.9 }
export const WHEELS: Wheels = [[-0.98, 1.43, 0.4, 0.38], [0.98, 1.43, 0.4, 0.38], [-1, -1.326, 0.48, 0.46], [1, -1.326, 0.48, 0.46]]
/** How high the body is above its normal place. */
export const LIFT = 0
export const VIEW: View = { back: 6.7, up: 2.95 }
