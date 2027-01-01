import * as math from "../../math/api";

export type DayPart = "morning" | "noon" | "night";

/** The desert has no rain. Heat, sandstorms and darkness make it hard instead. */
export interface Conditions {
  part: DayPart;
  /** Air temperature. Above 40 degrees the motor gets hot. */
  heat: number;
  /** Strength of the sandstorm, from 0 to 1. */
  storm: number;
  stormGoal: number;
  changeIn: number;
  wind: number;
}

const PARTS: DayPart[] = ["morning", "noon", "night"];
const HEAT: Record<DayPart, number> = { morning: 26, noon: 46, night: 12 };

export function conditionsOf(stage: number, dice: math.Dice): Conditions {
  const part = PARTS[stage % PARTS.length]!;
  return { part, heat: HEAT[part], storm: 0, stormGoal: 0, changeIn: math.rollBetween(dice, 15, 30), wind: math.rollBetween(dice, 0, Math.PI * 2) };
}

export function stepConditions(now: Conditions, dice: math.Dice, dt: number): void {
  now.changeIn -= dt;
  if (now.changeIn <= 0) {
    now.stormGoal = now.stormGoal > 0 ? 0 : math.rollBetween(dice, 0.5, 1);
    now.changeIn = math.rollBetween(dice, 20, 35);
  }
  now.storm = math.approach(now.storm, now.stormGoal, dt * 0.15);
}

/** In a strong storm the compass only shows a rough direction. */
export function compassReading(angle: number, now: Conditions): number {
  if (now.storm < 0.45) return angle;
  const rough = Math.PI / 4;
  return Math.round(angle / rough) * rough;
}
