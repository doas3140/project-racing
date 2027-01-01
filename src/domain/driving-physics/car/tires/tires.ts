import * as math from '../../../math/api.ts'

export type Tire = 'dry' | 'wet' | 'snow'
export const TIRES: readonly Tire[] = ['dry', 'wet', 'snow']

// Grip for each road wetness from 0 to 100. Dry is best up to about 25, then wet.
const GRIP: Record<Tire, readonly (readonly [number, number])[]> = {
  dry: [[0, 1], [10, 0.95], [25, 0.8], [45, 0.6], [70, 0.48], [100, 0.42]],
  wet: [[0, 0.76], [25, 0.8], [60, 0.86], [100, 0.83]],
  snow: [[0, 0.66], [30, 0.66], [60, 0.62], [100, 0.56]],
}
const GRIP_ON_SNOW: Record<Tire, number> = { dry: 0.26, wet: 0.42, snow: 0.84 }

/** How well a tire holds the road. Dry tires also like warm asphalt. snow: how much of the road is covered, from 0 to 100. */
export function grip(tire: Tire, wetness: number, asphaltTemperature: number, snow = 0) {
  const warmth = tire === 'dry' ? math.mix(0.95, 1, math.smoothstep(8, 32, asphaltTemperature)) : 1
  return math.mix(math.readCurve(GRIP[tire], wetness) * warmth, GRIP_ON_SNOW[tire], snow / 100)
}

/** How much grip is missing compared with the best tires for this road. 0 is nothing. */
export const missing = (tire: Tire, wetness: number, asphaltTemperature: number, snow = 0) =>
  1 - grip(tire, wetness, asphaltTemperature, snow) / Math.max(...TIRES.map(other => grip(other, wetness, asphaltTemperature, snow)))

/** How much of the engine reaches the road, from 0 to 1. The wrong tires spin or swim on the water, so the car is also slower when it goes straight. */
export const traction = (missing: number) => 1 - 0.85 * missing

const WORN: readonly (readonly [number, number])[] = [[0, 1], [0.6, 0.97], [0.85, 0.88], [1, 0.66], [1.3, 0.42]]
/** How much of its grip a used tire still has. wear: 0 is new, 1 is worn out. */
export const worn = (wear: number) => math.readCurve(WORN, wear)
