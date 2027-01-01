import * as math from '../../../math/api.ts'

/** Rain makes the road wet in about half a minute. Drying takes longer, and wind and dry air help. */
export function update(wetness: number, rain: number, wind: number, humidity: number, dt: number) {
  const goal = rain < 4 ? 0 : Math.min(100, 15 + rain * 1.05)
  const speed = goal > wetness ? 0.055 : 0.012 * (1 + wind / 100) * (1.6 - humidity / 100)
  return math.clamp(math.ease(wetness, goal, speed, dt), 0, 100)
}

export const describe = (wetness: number) => wetness < 12 ? 'Dry' : wetness < 45 ? 'Damp' : wetness < 80 ? 'Wet' : 'Puddles'
