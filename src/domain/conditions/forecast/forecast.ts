import type { Weather } from '../weather/weather.ts'
import * as humidity from './humidity/api.ts'
import * as temperature from './temperature/api.ts'

/** What is coming in about the next minute. Fog, rain and wind go from 0 to 100. */
export type Forecast = { fog: number, rain: number, wind: number, temperature: number, humidity: number }

export const create = (weather: Weather): Forecast => measure({ fog: 4, rain: weather.climate === 'desert' ? 0 : 5, wind: 14, temperature: 0, humidity: 0 }, weather)

/** Temperature and humidity are how it is now, not what is coming. */
export function measure(forecast: Forecast, weather: Weather) {
  forecast.temperature = temperature.measure(weather.hour, weather.rain, weather.climate)
  forecast.humidity = humidity.measure(weather.fog, weather.rain, weather.climate)
  return forecast
}
