import * as math from '../../../math/api.ts'
import { snowfall } from '../../weather/rain/rain.ts'
import * as timeOfDay from '../../weather/time-of-day/api.ts'
import type { Climate } from '../../weather/weather.ts'

/** Air temperature in degrees Celsius. Warm in the day, colder at night and in the rain, and below zero when it snows. The desert is hot in the day and cold at night. */
export const measure = (hour: number, rain: number, climate: Climate) => climate === 'desert' ? 9 + 34 * timeOfDay.daylight(hour) : math.mix(11 + 16 * timeOfDay.daylight(hour) - rain * 0.06, -2, snowfall(rain))
