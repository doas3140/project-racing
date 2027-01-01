import type { Panel } from "../../menu/api";
import * as physics from "../../physics/api";
import { lineGrip } from "../conditions/api";
import * as race from "../race/api";

export function panel(state: race.Race, player: number): Panel {
  const entry = state.entries[player]!;
  const { car } = entry;
  const place = race.order(state).indexOf(player) + 1;
  const inside = lineGrip(state.conditions, 7);
  const outside = lineGrip(state.conditions, -7);
  return {
    title: `P${place} of ${state.entries.length}   Lap ${Math.min(race.LAPS, Math.max(1, entry.laps.lap + 1))}/${race.LAPS}`,
    big: `${Math.round(physics.speed(car.body) * 3.6)} km/h`,
    rows: [
      { label: "Draft", value: car.draft > 0.5 ? "STRONG" : "", level: car.draft },
      { label: "Tires", value: `${Math.round((1 - car.wear) * 100)}%`, level: 1 - car.wear, warn: car.wear > 0.6 },
      { label: "Damage", value: `${Math.round(car.damage * 100)}%`, level: car.damage, warn: car.damage > 0.4 },
      { label: "Inside line", value: `${Math.round(inside * 100)}% grip`, warn: inside < outside },
      { label: "Outside line", value: `${Math.round(outside * 100)}% grip`, warn: outside < inside },
      { label: "Cautions", value: String(state.caution.count) },
    ],
    message: message(state, entry, place),
  };
}

function message(state: race.Race, entry: race.Entry, place: number): string | undefined {
  if (state.countdown > 0) return state.countdown > 3 ? "Ready" : String(Math.ceil(state.countdown));
  if (entry.finish !== null) return race.raceOver(state) ? `Finished P${place}\nMenu button or Esc: back to the menu` : `Finished P${place}`;
  if (entry.tireChange > 0) return `Changing tires ${entry.tireChange.toFixed(1)}`;
  if (state.caution.left > 0) {
    const offer = entry.changedIn === state.caution.count ? "" : "\nX: new tires, but you lose places";
    return `YELLOW FLAG   restart in ${Math.ceil(state.caution.left)}${offer}`;
  }
  return state.time < 1 || (state.caution.count > 0 && state.caution.quiet > 13.5) ? "GREEN FLAG!" : undefined;
}
