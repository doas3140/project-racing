import * as math from '../../math/api.ts'
import { STAND_SECONDS, type PitStop } from '../../race/pit-stop/api.ts'

/** How far the crew has run from the fence to the wheels. */
export function run({ lane }: PitStop, box: number) {
  if (!lane) return 0
  if (lane.step === 'in') return math.smoothstep(42, 10, box - lane.along)
  if (lane.step === 'out') return 1 - math.smoothstep(9, 29, lane.along - box)
  return 1
}

export function job(pit: PitStop, box: number) {
  const { lane, changing } = pit
  if (!lane) return 'wait'
  if (lane.step === 'standing' && changing > 0) {
    const done = 1 - changing / STAND_SECONDS
    if (done < 0.25) return 'loosen'
    if (done < 0.5) return 'remove'
    if (done < 0.75) return 'fit'
    return 'tighten'
  }
  if (lane.step !== 'in' && lane.along - box < 9) return 'cheer'
  return run(pit, box) > 0 ? 'run' : 'wait'
}
