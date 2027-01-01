import type { State } from '../game/api.ts'

type Kind = State['players'][number]['car']['kind']

// Idle and peak in Hz, speed in m/s at the top of each gear.
const engines = {
  formula: { idle: 115, peak: 495, gears: [19, 34, 49, 65, 81, 100] },
  'stock-car': { idle: 52, peak: 195, gears: [18, 35, 54, 75, 96] },
  truck: { idle: 38, peak: 126, gears: [12, 24, 38, 53, 72] },
  kart: { idle: 90, peak: 340, gears: [13, 27, 43] },
}

export function pitch(kind: Kind, speed: number) {
  const { idle, peak, gears } = engines[kind]
  const pace = Math.abs(speed)
  const gear = gears.findIndex(limit => pace < limit)
  if (gear < 0) return peak
  const start = gear === 0 ? 0 : gears[gear - 1]
  const low = gear === 0 ? idle : peak * 0.65
  return low + (peak - low) * (pace - start) / (gears[gear] - start)
}

export function countdownCue(before: number | undefined, now: number) {
  if (now > 0 && now !== before) return 520
  if (now === 0 && before !== undefined && before > 0) return 1040
  return 0
}
