import * as math from '../../../math/api.ts'
import type { Climate } from '../../weather/weather.ts'

/** Water in the air, from 0 to 100. */
export const measure = (fog: number, rain: number, climate: Climate) => climate === 'desert' ? 9 : math.clamp(38 + rain * 0.5 + fog * 0.35, 0, 100)
