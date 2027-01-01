import type { Driving, Size, View, Wheels } from '../../driving-physics/car/kinds/kinds.ts'

/** Big and strong. It is not very fast, but sand hardly slows it down. */
export const DRIVING: Driving = { mass: 2200, power: 900_000, bestPush: 14, bestBrakes: 42, tireGrip: 2.9, fastestTurn: 1.3, soft: 0.16, wing: 'none' }
/** The driver sits under the roof. */
export const COCKPIT = { size: 0.72, down: 0.14, back: 0.2 }
export const SIZE: Size = { radius: 1.65, reach: 1.15 }
export const WHEELS: Wheels = [[-1.3, 1.55, 0.86, 0.72], [1.3, 1.55, 0.86, 0.72], [-1.3, -1.55, 0.86, 0.72], [1.3, -1.55, 0.86, 0.72]]
/** How high the body is above its normal place. */
export const LIFT = 0.85
export const VIEW: View = { back: 9.6, up: 4.5 }
