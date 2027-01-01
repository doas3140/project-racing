import * as math from '../../math/api.ts'
import type { Forecast } from '../forecast/forecast.ts'
import * as timeOfDay from '../weather/time-of-day/api.ts'
import { snowfall } from '../weather/rain/rain.ts'
import * as weathers from '../weather/weather.ts'
import * as asphaltTemperature from './asphalt-temperature/api.ts'
import * as wetness from './wetness/api.ts'

/** wetness: 0 to 100. snow: how much of the road is covered, 0 to 100. temperature: of the asphalt, in degrees Celsius. */
export type Road = { wetness: number, snow: number, temperature: number }

const heat = (wet: number, forecast: Forecast, weather: weathers.Weather) =>
  asphaltTemperature.goal(forecast.temperature, timeOfDay.daylight(weather.hour), weathers.clouds(weather), wet)

export const create = (forecast: Forecast, weather: weathers.Weather): Road => ({ wetness: 0, snow: 0, temperature: heat(0, forecast, weather) })

/** The road follows the weather slowly. */
export function update(road: Road, forecast: Forecast, weather: weathers.Weather, dt: number) {
  road.wetness = wetness.update(road.wetness, weather.rain, weather.wind, forecast.humidity, dt)
  const falling = snowfall(weather.rain) * 100
  road.snow = math.clamp(math.ease(road.snow, falling, falling > road.snow ? 0.12 : 0.04, dt), 0, 100)      // Melts slowly
  road.temperature = asphaltTemperature.update(road.temperature, heat(road.wetness, forecast, weather), dt)
}

/** One word for the screen. */
export const describe = (road: Road) => road.snow > 30 ? 'Snow' : wetness.describe(road.wetness)
