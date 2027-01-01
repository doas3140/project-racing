import type { Mode } from "../engine/api";
import * as physics from "../physics/api";
import * as race from "./race/api";
import * as screen from "./screen/api";

export const mode: Mode<race.Race> = {
  id: "nascar",
  name: "NASCAR",
  tagline: "Pack racing and contact",
  howTo: ["Follow close behind a car: the draft makes you faster", "Rubbing is fine, big crashes bring out the yellow flag", "The best line moves outside as the road heats up"],
  create: race.newRace,
  step: race.stepRace,
  finished: race.raceOver,
  view: screen.view,
  panel: screen.panel,
  motor(state, player) {
    const { car } = state.entries[player]!;
    return { effort: Math.min(1, physics.speed(car.body) / 80) * (0.6 + 0.4 * car.effort), note: 62 };
  },
};
