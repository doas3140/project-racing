import type { Loop } from "./loop";

/** Counts laps. The four quarters must be driven in order, so a shortcut does not count. */
export interface LapCount {
  lap: number;
  quarter: number;
}

/** A car on the grid is just behind the line, so its first lap has not started yet. */
export function beforeStart(): LapCount {
  return { lap: -1, quarter: 3 };
}

/** Returns true when this move completed or started a lap. */
export function countLap(count: LapCount, loop: Loop, along: number): boolean {
  const next = (count.quarter + 1) % 4;
  if (Math.floor((along / loop.length) * 4) !== next) return false;
  count.quarter = next;
  if (next !== 0) return false;
  count.lap++;
  return true;
}

/** The whole distance driven since the start line. Used for the race order. */
export function raceDistance(count: LapCount, loop: Loop, along: number): number {
  const base = (count.quarter * loop.length) / 4;
  let rest = along - base;
  if (rest > loop.length / 2) rest -= loop.length;
  if (rest < -loop.length / 2) rest += loop.length;
  return count.lap * loop.length + base + rest;
}
