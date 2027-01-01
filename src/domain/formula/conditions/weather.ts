import * as math from "../../math/api";

export interface Conditions {
  /** How hard it rains, from 0 to 1. */
  rain: number;
  /** The rain that comes next. Players see it before it arrives. */
  forecast: number;
  changeIn: number;
  /** Water on the asphalt, from 0 to 1. It follows the rain slowly. */
  wetness: number;
  asphalt: number;
}

export function firstConditions(dice: math.Dice): Conditions {
  return { rain: 0, forecast: math.rollBetween(dice, 0.5, 1), changeIn: math.rollBetween(dice, 30, 55), wetness: 0, asphalt: 38 };
}

export function stepConditions(now: Conditions, dice: math.Dice, dt: number): void {
  now.changeIn -= dt;
  if (now.changeIn <= 0) {
    now.rain = now.forecast;
    now.forecast = math.roll(dice) < 0.5 ? 0 : math.rollBetween(dice, 0.3, 1);
    now.changeIn = math.rollBetween(dice, 30, 55);
  }
  // Water gathers faster than it dries.
  now.wetness = math.approach(now.wetness, now.rain, dt * (now.rain > now.wetness ? 0.06 : 0.025));
  now.asphalt = math.approach(now.asphalt, 38 - now.rain * 18, dt * 0.5);
}

export function rainName(rain: number): string {
  if (rain < 0.1) return "Dry";
  return rain < 0.6 ? "Light rain" : "Heavy rain";
}
