import * as math from '../../math/api.ts'
import { snowfall } from './rain/rain.ts'
import * as timeOfDay from './time-of-day/api.ts'

/** In the desert it never rains, and instead of fog there is sand in the air. Where it is steady, the weather never changes. */
export type Climate = 'mild' | 'desert' | 'steady'
/** What it is like right now. Fog, rain and wind go from 0 to 100. */
export type Weather = { climate: Climate, fog: number, rain: number, wind: number, windDirection: number, hour: number }

export const create = (hour: number, windDirection: number, climate: Climate = 'mild'): Weather => ({ climate, fog: 0, rain: 0, wind: 12, windDirection, hour })

/** One name for the whole combination, for the screen. */
export function describe({ climate, fog, rain, wind, hour }: Weather) {
  if (climate === 'desert' && fog > 30) return fog > 65 ? 'Sandstorm' : 'Dusty'
  if (snowfall(rain) > 0.5) return 'Snow'
  if (rain > 65) return 'Heavy rain'
  if (rain > 30) return 'Rain'
  if (fog > 65) return 'Thick fog'
  if (rain > 8) return 'Light rain'
  if (fog > 30) return 'Foggy'
  if (wind > 65) return 'Windy'
  if (timeOfDay.sunset(hour) > 0.5) return 'Sunset'
  return timeOfDay.daylight(hour) < 0.4 ? 'Clear night' : 'Sunny'
}

/** How gray the sky is, from 0 to 1. */
export const clouds = (weather: Weather) => math.clamp(weather.climate === 'desert' ? weather.fog / 200 : Math.max(weather.rain / 45, weather.fog / 80))
