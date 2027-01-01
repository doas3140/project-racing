import * as math from '../../../math/api.ts'

/** Hours that pass in one second of racing: 12 minutes every 10 seconds. */
export const HOURS_PER_SECOND = 0.02

/** 1 during the day, 0 at night. */
export const daylight = (hour: number) => math.smoothstep(5, 7.5, hour) * (1 - math.smoothstep(18, 20.8, hour))

/** 1 when the sun is low. */
export const sunset = (hour: number) => {
  const evening = math.smoothstep(16.5, 18.8, hour) * (1 - math.smoothstep(19.4, 20.8, hour))
  const morning = math.smoothstep(5, 6, hour) * (1 - math.smoothstep(6.5, 8.5, hour))
  return Math.max(evening, morning)
}

export function clock(hour: number) {
  const minutes = Math.floor(hour * 12) * 5
  return Math.floor(minutes / 60) + ':' + String(minutes % 60).padStart(2, '0')
}
