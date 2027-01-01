import { mix } from './numbers.ts'

/** Always the same "random" number from 0 to 1 for the same input. */
export function scatter(a: number, b = 0) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return s - Math.floor(s)
}

/** Smooth hills from 0 to 1. */
export function noise(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y)
  const fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy)
  return mix(mix(scatter(ix, iy), scatter(ix + 1, iy), u), mix(scatter(ix, iy + 1), scatter(ix + 1, iy + 1), u), v)
}
