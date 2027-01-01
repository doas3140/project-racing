import { describe, expect, test } from "vitest";
import { STEP, type AnyMode } from "../src/domain/engine/api";
import * as dakar from "../src/domain/dakar/api";
import * as formula from "../src/domain/formula/api";
import * as nascar from "../src/domain/nascar/api";

const DRIVERS: Record<string, object> = {
  formula: { skill: 0.9, lane: 0, team: 0 },
  nascar: { skill: 0.96, lane: 0, habit: 0 },
  dakar: { nerve: 0.88, repairs: false },
};

/** Lets computer drivers race on their own until the end. Returns the state and the seconds it took. */
function simulate(mode: AnyMode, seed: number, watch: (state: any) => void = () => {}) {
  const state = mode.create({ players: 1, seed });
  state.entries[0].computer = { ...DRIVERS[mode.id] };
  let time = 0;
  while (!mode.finished(state) && time < 1500) {
    mode.step(state, [], STEP);
    time += STEP;
    watch(state);
  }
  return { state, time };
}

describe.each([formula.mode, nascar.mode, dakar.mode] as AnyMode[])("$name", (mode) => {
  test.each([1, 22, 333])("a whole race can be finished (seed %i)", (seed) => {
    const { state, time } = simulate(mode, seed);
    if (process.env.REPORT) console.log(mode.id, seed, `${time.toFixed(0)} s`, report(mode.id, state));
    expect(mode.finished(state)).toBe(true);
    expect(JSON.stringify(state)).not.toContain("null,\"z\"");
  });

  test("the state is plain data and a race carries on exactly from a copy", () => {
    const state = mode.create({ players: 2, seed: 5 });
    const input = { steer: 0.2, throttle: 1, brake: 0, boost: false, action: false };
    for (let i = 0; i < 1200; i++) mode.step(state, [input, input], STEP);
    const copy = JSON.parse(JSON.stringify(state));
    for (let i = 0; i < 600; i++) {
      mode.step(state, [input, input], STEP);
      mode.step(copy, [input, input], STEP);
    }
    expect(JSON.stringify(copy)).toBe(JSON.stringify(state));
  });
});

function report(id: string, state: any): string {
  const two = (n: number | null) => (n === null ? "-" : n.toFixed(2));
  if (id === "formula") return state.entries.map((e: any) => `lap ${e.laps.lap} best ${two(e.bestLap)} ${e.car.tires.kind} dmg ${two(e.car.damage)}`).join(" | ");
  if (id === "nascar") return `cautions ${state.caution.count} heat ${two(state.conditions.heat)} ` + state.entries.map((e: any) => `${e.laps.lap}:${two(e.finish)} d${two(e.car.damage)}`).join(" | ");
  return state.entries.map((e: any) => `total ${two(e.total)} missed ${e.missed} fuel ${two(e.truck.fuel)} dmg ${two(e.truck.damage)}`).join(" | ");
}
