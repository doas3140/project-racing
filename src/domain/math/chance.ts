/** A random source that is plain data, so it can live inside a game's state. */
export interface Dice {
  seed: number;
}

/** Returns a number from 0 up to 1 and moves the dice on. */
export function roll(dice: Dice): number {
  dice.seed = (dice.seed + 0x6d2b79f5) | 0;
  let t = dice.seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function rollBetween(dice: Dice, low: number, high: number): number {
  return low + roll(dice) * (high - low);
}

function corner(x: number, z: number, seed: number): number {
  let h = Math.imul(x, 374761393) ^ Math.imul(z, 668265263) ^ Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth noise from 0 to 1. The same place and seed always give the same value. */
export function noise(x: number, z: number, seed: number): number {
  const x0 = Math.floor(x);
  const z0 = Math.floor(z);
  const fx = x - x0;
  const fz = z - z0;
  const u = fx * fx * (3 - 2 * fx);
  const v = fz * fz * (3 - 2 * fz);
  const near = corner(x0, z0, seed) * (1 - u) + corner(x0 + 1, z0, seed) * u;
  const far = corner(x0, z0 + 1, seed) * (1 - u) + corner(x0 + 1, z0 + 1, seed) * u;
  return near * (1 - v) + far * v;
}
