import * as math from '../math/api.ts'
import * as forecasts from './forecast/api.ts'
import * as roads from './road/api.ts'
import * as randomizers from './weather-randomizer/api.ts'
import * as timeOfDay from './weather/time-of-day/api.ts'
import * as weathers from './weather/api.ts'

export type Conditions = { randomizer: randomizers.Randomizer, forecast: forecasts.Forecast, weather: weathers.Weather, road: roads.Road }

export function create(climate: weathers.Climate = 'mild', random = Math.random): Conditions {
  const weather = weathers.create(math.between(11, 17, random), math.between(0, Math.PI * 2, random), climate)
  const forecast = forecasts.create(weather)
  return { randomizer: randomizers.create(forecast, weather, random), forecast, weather, road: roads.create(forecast, weather) }
}

/** Randomizer, then forecast, then weather, then road. On lap 1 only the forecast moves. */
export function update({ randomizer, forecast, weather, road }: Conditions, weatherMayChange: boolean, dt: number, random = Math.random) {
  randomizers.update(randomizer, forecast, weather, weatherMayChange, dt, random)
  weather.hour = (weather.hour + dt * timeOfDay.HOURS_PER_SECOND) % 24
  forecasts.measure(forecast, weather)
  roads.update(road, forecast, weather, dt)
}
