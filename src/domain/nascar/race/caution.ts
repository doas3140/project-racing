/** The yellow flag: after a big crash everybody slows down and the pack closes up again. */
export interface Caution {
  /** Seconds left. 0 means racing. */
  left: number;
  count: number;
  /** Small crashes right after a restart do not stop the race again. */
  quiet: number;
}

export const CAUTION_TIME = 16;
const PACE = 30;
const CATCH_UP = 48;
const BIG_CRASH = 4.5;

export function noCaution(): Caution {
  return { left: 0, count: 0, quiet: 6 };
}

export function reportCrash(caution: Caution, hit: number): void {
  if (hit < BIG_CRASH || caution.left > 0 || caution.quiet > 0) return;
  caution.left = CAUTION_TIME;
  caution.count++;
}

export function stepCaution(caution: Caution, dt: number): void {
  if (caution.left > 0) {
    caution.left = Math.max(0, caution.left - dt);
    if (caution.left === 0) caution.quiet = 15;
  } else caution.quiet = Math.max(0, caution.quiet - dt);
}

/** The fastest anyone may go. Far behind, a car may catch up. Close behind, it must not pass. */
export function speedLimit(caution: Caution, gapAhead: number, changingTires: boolean): number {
  if (caution.left === 0) return changingTires ? 20 : Infinity;
  if (changingTires) return 16;
  if (gapAhead === Infinity) return PACE;
  return gapAhead > 14 ? CATCH_UP : gapAhead > 9 ? PACE : PACE - 4;
}
