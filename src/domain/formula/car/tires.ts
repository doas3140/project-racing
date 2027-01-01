import type { Conditions } from "../conditions/api";

export type TireKind = "soft" | "hard" | "wet";

export interface Tires {
  kind: TireKind;
  /** 0 is new, 1 is finished. */
  wear: number;
}

interface TireFacts {
  grip: number;
  /** Seconds of normal driving until the tire is finished. */
  life: number;
  /** The amount of water this tire likes best. */
  water: number;
}

const FACTS: Record<TireKind, TireFacts> = {
  soft: { grip: 1.08, life: 130, water: 0 },
  hard: { grip: 1, life: 300, water: 0 },
  wet: { grip: 0.96, life: 220, water: 0.9 },
};

export const TIRE_ORDER: TireKind[] = ["soft", "hard", "wet"];

export function tireGrip(tires: Tires, wetness: number): number {
  const facts = FACTS[tires.kind];
  return facts.grip * (1 - 0.4 * tires.wear ** 2) * (1 - 0.38 * Math.abs(wetness - facts.water));
}

/** Sliding and hot asphalt wear a tire faster. A wet tire on a dry road overheats. */
export function wearTires(tires: Tires, conditions: Conditions, speed: number, slide: number, dt: number): void {
  const facts = FACTS[tires.kind];
  const heat = 0.7 + (conditions.asphalt - 20) / 60;
  const overheating = tires.kind === "wet" ? 1 + 2 * Math.max(0, 0.4 - conditions.wetness) : 1;
  const work = Math.min(1, speed / 40) * (1 + Math.min(slide, 6) * 0.35);
  tires.wear = Math.min(1, tires.wear + (work * heat * overheating * dt) / facts.life);
}
