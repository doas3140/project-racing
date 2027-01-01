import type { Mode } from "../engine/api";
import * as physics from "../physics/api";
import * as race from "./race/api";
import * as screen from "./screen/api";

export const mode: Mode<race.Rally> = {
  id: "dakar",
  name: "Dakar",
  tagline: "Find your way and survive",
  howTo: ["No road: follow the compass to every waypoint", "Watch fuel, motor heat and damage", "Stop and hold X to repair, refuel at the blue tent"],
  create: race.newRally,
  step: race.stepRally,
  finished: race.rallyOver,
  view: screen.view,
  panel: screen.panel,
  motor(state, player) {
    const { truck } = state.entries[player]!;
    return { effort: Math.min(1, physics.speed(truck.body) / 45) * 0.6 + 0.4 * truck.effort, note: 48 };
  },
};
