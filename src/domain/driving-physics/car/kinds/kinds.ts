import type { Wing } from '../aerodynamics/api.ts'

/** mass in kg, power in watts. bestPush and bestBrakes: the most it can speed up and slow down, in m/s². fastestTurn in radians per second.
 * soft: how much grass and deep sand slow it down, from 0 to 1. */
export type Driving = { mass: number, power: number, bestPush: number, bestBrakes: number, tireGrip: number, fastestTurn: number, soft: number, wing: Wing }
/** For bumping into things a car is three circles in a row: one in the middle, and one `reach` to the front and to the back. */
export type Size = { radius: number, reach: number }
/** Every wheel: x, z, radius, width. */
export type Wheels = readonly (readonly [number, number, number, number])[]
/** Where the camera is: meters behind the car, and above it. */
export type View = { back: number, up: number }
export type CarKind = 'formula' | 'stock-car' | 'truck' | 'kart'

