import * as math from '../../../math/api.ts'

/** Hits softer than this, in meters per second, are not felt. */
export const SOFTEST = 1
const HARDEST = 15

/** How a hit feels: strong is the heavy shaking, weak the fine buzzing (both 0 to 1), duration in milliseconds. */
export function feel(hit: number) {
  const hard = math.clamp((hit - SOFTEST) / (HARDEST - SOFTEST))
  return { strong: 0.2 + 0.8 * hard, weak: 0.4 + 0.6 * hard, duration: 130 + 570 * hard }
}

/** Shakes one controller. The game never waits for it, and a controller that cannot shake is fine. */
export function shake(pad: Gamepad, hit: number) {
  const { strong, weak, duration } = feel(hit)
  pad.vibrationActuator?.playEffect('dual-rumble', { duration, strongMagnitude: strong, weakMagnitude: weak })?.catch(() => {})
}
