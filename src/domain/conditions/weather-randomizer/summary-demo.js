// A small model of the idea, only for the summary pages. Not game code.
// Every tick the forecast changes a little, and the weather takes a step towards it.
export const TICK_SECONDS = 10
export const FIRST_LAP_TICKS = 6            // regular weather for the first lap, about 1 minute
export const NAMES = ['fog', 'rain', 'wind']

const clamp = (v, min = 0, max = 100) => Math.max(min, Math.min(max, v))
const between = (a, b) => a + Math.random() * (b - a)
const daylight = hour => clamp((20.5 - hour) / 4, 0, 1)
// Often calm, sometimes extreme.
const newGoal = () => Math.random() < 0.35 ? between(0, 15) : between(30, 100)

function measure(state) {
  const { weather, forecast } = state
  forecast.temperature = 14 + 14 * daylight(state.hour) - weather.rain * 0.05
  forecast.humidity = clamp(40 + weather.rain * 0.45 + weather.fog * 0.2)
}

export function createRace() {
  const state = {
    ticks: 0, hour: between(12, 18),
    weather: { fog: 0, rain: 0, wind: 10 },
    forecast: { fog: 5, rain: 5, wind: 10 },
    goals: { fog: newGoal(), rain: between(50, 100), wind: newGoal() },
    road: { wetness: 0, temperature: 0 },
  }
  measure(state)
  state.road.temperature = asphaltGoal(state)
  return state
}

const asphaltGoal = state => state.forecast.temperature + 18 * daylight(state.hour) * (1 - state.weather.rain / 130)

export function tick(state) {
  const { weather, forecast, goals, road } = state
  state.ticks++
  state.hour += 0.2                         // 12 minutes of daylight per tick
  for (const name of NAMES) {
    if (Math.random() < 0.13) goals[name] = newGoal()
    forecast[name] = clamp(forecast[name] + clamp((goals[name] - forecast[name]) * 0.4, -14, 14) + between(-3, 3))
    if (state.ticks >= FIRST_LAP_TICKS) weather[name] = clamp(weather[name] + clamp((forecast[name] - weather[name]) * 0.35, -15, 15) + between(-2, 2))
  }
  measure(state)
  road.wetness = clamp(road.wetness + (weather.rain - road.wetness) * (weather.rain > road.wetness ? 0.35 : 0.12))
  road.temperature += (asphaltGoal(state) - road.temperature) * 0.2
}

export function clock(hour) {
  const minutes = Math.round(hour * 60 / 5) * 5 % (24 * 60)
  const name = hour < 18 ? 'Day' : hour < 20.5 ? 'Sunset' : 'Night'
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')} ${name}`
}

// Runs the race timer. speed 1 is real time.
export function run(onTick, onFrame) {
  const timer = { state: createRace(), seconds: 0, speed: 5, playing: true }
  timer.restart = () => { timer.state = createRace(); timer.seconds = 0; onTick(timer) }
  let last = performance.now()
  const frame = now => {
    if (timer.playing) timer.seconds += Math.min(0.25, (now - last) / 1000) * timer.speed
    last = now
    while (timer.state.ticks < Math.floor(timer.seconds / TICK_SECONDS)) { tick(timer.state); onTick(timer) }
    onFrame?.(timer)
    requestAnimationFrame(frame)
  }
  onTick(timer)
  requestAnimationFrame(frame)
  return timer
}
