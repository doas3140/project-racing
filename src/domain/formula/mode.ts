import type { Mode } from "../engine/api";
import * as physics from "../physics/api";
import * as race from "./race/api";
import * as screen from "./screen/api";

export const mode: Mode<race.Race> = {
  id: "formula",
  name: "Formula",
  tagline: "Precision and strategy",
  howTo: ["Downforce: fast corners hold better than slow ones", "Braking fills the battery, A uses it to overtake", "Read the forecast and pit for the right tires"],
  create: race.newRace,
  step: race.stepRace,
  finished: race.raceOver,
  view: screen.view,
  panel: screen.panel,
  motor(state, player) {
    const { car } = state.entries[player]!;
    return { effort: Math.min(1, physics.speed(car.body) / 85) * (0.6 + 0.4 * car.effort), note: 130 };
  },
};
