import type { Driving, Size, View, Wheels } from '../../driving-physics/car/kinds/api.ts'

// A quick start, plenty of grip and little speed lost off the road.
export const DRIVING: Driving = { mass: 620, power: 320_000, bestPush: 19, bestBrakes: 38, tireGrip: 3.2, fastestTurn: 1.4, soft: 0.2, wing: 'none' }
export const COCKPIT = { size: 1, down: 0, back: -0.08 }
export const SIZE: Size = { radius: 1.22, reach: 0.7 }
export const WHEELS: Wheels = [[-0.98, 1, 0.45, 0.54], [0.98, 1, 0.45, 0.54], [-1, -0.97, 0.54, 0.68], [1, -0.97, 0.54, 0.68]]
export const LIFT = 0
export const VIEW: View = { back: 7, up: 3.65 }
