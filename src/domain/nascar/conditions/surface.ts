import * as math from "../../math/api";
import * as map from "../map/api";

/** The oval has no rain. Here the road itself changes, because every car leaves rubber and heat on it. */
export interface Conditions {
  /** Heat in the road. The inside line gets slippery when it is hot. */
  heat: number;
  /** Rubber on the outside line. It is dusty at first and gets faster during the race. */
  rubber: number;
}

export function firstConditions(): Conditions {
  return { heat: 0.1, rubber: 0 };
}

export function stepConditions(now: Conditions, racing: boolean, dt: number): void {
  // The road cools down behind the pace car.
  now.heat = math.clamp(now.heat + (racing ? dt / 170 : -dt / 90), 0, 1);
  if (racing) now.rubber = Math.min(1, now.rubber + dt / 190);
}

/** How good the grip is at this height on the road, where 1 is normal. */
export function lineGrip(now: Conditions, left: number): number {
  if (left > map.HALF_WIDTH) return 0.72;
  const high = math.clamp((map.HALF_WIDTH - left) / (map.HALF_WIDTH * 2), 0, 1);
  return math.mix(1.02 - now.heat * 0.16, 0.88 + now.rubber * 0.16, high);
}

/** The fastest line right now, measured to the left of the middle. */
export function bestLine(now: Conditions): number {
  return lineGrip(now, 7) * 0.985 > lineGrip(now, -6) ? 6 : -5;
}
