export const STEP = 1 / 120;
const LONGEST_FRAME = 0.1;

/** Cuts uneven frames into equal steps, so the game runs the same on every screen. */
export function makeClock() {
  let left = 0;
  return (frame: number, step: (dt: number) => void): void => {
    left += Math.min(frame, LONGEST_FRAME);
    while (left >= STEP) {
      step(STEP);
      left -= STEP;
    }
  };
}
