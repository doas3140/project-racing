import * as math from '../../math/api.ts'
import type { Forecast } from '../forecast/forecast.ts'
import type { Weather } from '../weather/weather.ts'

export const TICK_SECONDS = 10
const NAMES = ['fog', 'rain', 'wind'] as const
type Sky = Record<typeof NAMES[number], number>

/**
 * goals: where the forecast is slowly going. Nobody sees these.
 * forecast, weather: the next step for each. The real values glide there, so nothing jumps.
 */
export type Randomizer = { seconds: number, goals: Sky, forecast: Sky, weather: Sky }

// Often calm, sometimes extreme.
const newGoal = (random: () => number) => random() < 0.4 ? math.between(0, 12, random) : math.between(35, 100, random)

export const create = (forecast: Forecast, weather: Weather, random = Math.random): Randomizer => ({
  seconds: 0,
  // It always starts to look like rain at first, so every race changes.
  // In the desert it is a sandstorm instead.
  goals: weather.climate === 'desert' ? { fog: math.between(65, 100, random), rain: 0, wind: math.between(50, 100, random) } : { fog: newGoal(random) * 0.7, rain: math.between(55, 100, random), wind: newGoal(random) },
  forecast: { fog: forecast.fog, rain: forecast.rain, wind: forecast.wind },
  weather: { fog: weather.fog, rain: weather.rain, wind: weather.wind },
})

function tick(randomizer: Randomizer, names: readonly (keyof Sky)[], weatherMayChange: boolean, random: () => number) {
  const { goals, forecast, weather } = randomizer
  for (const name of names) {
    if (random() < 0.14 && (weatherMayChange || name !== 'rain')) goals[name] = newGoal(random)
    forecast[name] = math.clamp(forecast[name] + math.clamp((goals[name] - forecast[name]) * 0.4, -16, 16) + math.between(-3, 3, random), 0, 100)
    if (weatherMayChange) weather[name] = math.clamp(weather[name] + math.clamp((forecast[name] - weather[name]) * 0.45, -20, 20) + math.between(-2, 2, random), 0, 100)
  }
}

/** Every 10 seconds the forecast changes a little, and the weather takes a step towards it. */
export function update(randomizer: Randomizer, forecast: Forecast, weather: Weather, weatherMayChange: boolean, dt: number, random = Math.random) {
  randomizer.seconds += dt
  while (randomizer.seconds >= TICK_SECONDS) {
    randomizer.seconds -= TICK_SECONDS
    tick(randomizer, weather.climate === 'steady' ? [] : weather.climate === 'desert' ? ['fog', 'wind'] : NAMES, weatherMayChange, random)
  }
  for (const name of NAMES) {
    forecast[name] = math.ease(forecast[name], randomizer.forecast[name], 0.5, dt)
    weather[name] = math.ease(weather[name], randomizer.weather[name], 0.3, dt)
  }
}
