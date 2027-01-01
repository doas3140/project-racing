export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value))
export const mix = (from: number, to: number, share: number) => from + (to - from) * share
export const between = (min: number, max: number, random = Math.random) => mix(min, max, random())

/** 0 below `from`, 1 above `to`, and a soft step between them. */
export function smoothstep(from: number, to: number, value: number) {
  const t = clamp((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}

/** Moves towards the target, by at most `step`. */
export const approach = (value: number, target: number, step: number) => value + clamp(target - value, -step, step)

/** Moves a share of the way to the target. The result does not depend on the frame rate. */
export const ease = (value: number, target: number, speed: number, dt: number) => mix(target, value, Math.exp(-speed * dt))

/** The shortest way around, from -PI to PI. */
export const wrapAngle = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle))

/** Reads a value from a line through [x, y] points, sorted by x. */
export function readCurve(points: readonly (readonly [number, number])[], x: number) {
  if (x <= points[0][0]) return points[0][1]
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1], [x1, y1] = points[i]
    if (x <= x1) return mix(y0, y1, (x - x0) / (x1 - x0))
  }
  return points[points.length - 1][1]
}
