/** What a driver is doing right now, no matter which device they use. */
export interface Input {
  /** -1 is full left, 1 is full right. */
  steer: number;
  throttle: number;
  brake: number;
  /** A on a controller. */
  boost: boolean;
  /** X on a controller. */
  action: boolean;
}

export const STILL: Input = { steer: 0, throttle: 0, brake: 0, boost: false, action: false };
