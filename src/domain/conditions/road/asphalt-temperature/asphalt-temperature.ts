import * as math from '../../../math/api.ts'

/** The sun heats the road above the air temperature. Water cools it. */
export const goal = (air: number, daylight: number, clouds: number, wetness: number) => air + 20 * daylight * (1 - clouds * 0.8) * (1 - wetness / 130)

export const update = (celsius: number, target: number, dt: number) => math.ease(celsius, target, 0.02, dt)
