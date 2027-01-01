import type { Driving, Size, View, Wheels } from '../../driving-physics/car/kinds/kinds.ts'

/** Light, with strong brakes and a lot of grip. */
export const DRIVING: Driving = { mass: 600, power: 440_000, bestPush: 16, bestBrakes: 75, tireGrip: 3.1, fastestTurn: 1.32, soft: 1, wing: 'standard' }
/** How big the driver and the steering wheel are, and how deep they sit. */
export const COCKPIT = { size: 1, down: 0, back: 0.154 }
export const SIZE: Size = { radius: 1.3, reach: 0.9 }
export const WHEELS: Wheels = [[-0.98, 1.43, 0.4, 0.38], [0.98, 1.43, 0.4, 0.38], [-1, -1.326, 0.48, 0.46], [1, -1.326, 0.48, 0.46]]
/** How high the body is above its normal place. */
export const LIFT = 0
export const VIEW: View = { back: 6.7, up: 2.95 }
