import * as math from '../../math/api.ts'

/** The finish is this many meters to the east of the start. */
export const END = 5600

/** The way through the desert: how far north or south it is, for every x. */
export const way = (x: number) => 95 * Math.sin(x / 270) + 55 * Math.sin(x / 121 + 1.3) + 18 * Math.sin(x / 66 + 0.4)
const turn = (x: number) => 95 / 270 * Math.cos(x / 270) + 55 / 121 * Math.cos(x / 121 + 1.3) + 18 / 66 * Math.cos(x / 66 + 0.4)
/** Meters to the middle of the way. */
export const distance = (x: number, z: number) => Math.abs(z - way(x)) / Math.hypot(1, turn(x))

/** How high the sand is. It is flat at the start, then there are hills on the way, and much higher ones beside it. */
export function height(x: number, z: number) {
  const hilly = math.smoothstep(40, 190, x) * (1 - math.smoothstep(END - 60, END + 20, x) * 0.8)
  const hills = 17 * math.noise(x / 88 + 3, z / 88 + 7) + 2 * math.noise(x / 36 + 11, z / 36)
  const beside = math.smoothstep(42, 210, distance(x, z))
  return hilly * hills + beside * (8 + 46 * math.noise(x / 150 + 40, z / 150 + 2))
}
