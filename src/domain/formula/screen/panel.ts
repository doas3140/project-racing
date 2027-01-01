import type { Panel } from "../../menu/api";
import * as physics from "../../physics/api";
import { rainName } from "../conditions/api";
import * as map from "../map/api";
import * as race from "../race/api";

export function panel(state: race.Race, player: number): Panel {
  const entry = state.entries[player]!;
  const { car } = entry;
  const place = race.order(state).indexOf(player) + 1;
  const { conditions } = state;
  return {
    title: `P${place} of ${state.entries.length}   Lap ${Math.min(race.LAPS, Math.max(1, entry.laps.lap + 1))}/${race.LAPS}`,
    big: `${Math.round(physics.speed(car.body) * 3.6)} km/h`,
    rows: [
      { label: `Tires: ${car.tires.kind}`, value: `${Math.round((1 - car.tires.wear) * 100)}%`, level: 1 - car.tires.wear, warn: car.tires.wear > 0.7 },
      { label: "Battery", value: car.boosting ? "BOOST" : "", level: car.battery },
      { label: "Wing damage", value: `${Math.round(car.damage * 100)}%`, warn: car.damage > 0.3 },
      { label: "Next tires (X)", value: entry.nextTires },
      { label: "Weather", value: rainName(conditions.rain) },
      { label: `In ${Math.ceil(conditions.changeIn)} s`, value: rainName(conditions.forecast) },
      { label: "Water on road", value: "", level: conditions.wetness },
      { label: "Best lap", value: entry.bestLap ? `${entry.bestLap.toFixed(1)} s` : "-" },
    ],
    message: message(state, entry, place),
  };
}

function message(state: race.Race, entry: race.Entry, place: number): string | undefined {
  if (state.countdown > 0) return state.countdown > 3 ? "Ready" : String(Math.ceil(state.countdown));
  if (entry.finish !== null) return race.raceOver(state) ? `Finished P${place}\nMenu button or Esc: back to the menu` : `Finished P${place}`;
  if (!map.inPitLane(entry.along, entry.left)) return state.time < 1 ? "GO!" : undefined;
  if (entry.serviced) return "New tires. Go!";
  if (entry.service > 0) return `Changing tires ${Math.max(0, race.PIT_TIME - entry.service).toFixed(1)}`;
  return `Stop in the pit lane for ${entry.nextTires} tires`;
}
