import * as math from "../../math/api";
import type { Panel } from "../../menu/api";
import * as physics from "../../physics/api";
import * as conditions from "../conditions/api";
import * as map from "../map/api";
import * as race from "../race/api";

function clockTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${(seconds % 60).toFixed(1).padStart(4, "0")}`;
}

export function panel(state: race.Rally, player: number): Panel {
  const entry = state.entries[player]!;
  const { truck } = entry;
  const desert = race.desertOfRally(state);
  const place = race.order(state).indexOf(player) + 1;
  const goal = desert.waypoints[entry.next];
  const now = state.conditions;
  const away = goal ? Math.hypot(goal.x - truck.body.x, goal.z - truck.body.z) : 0;
  const angle = goal ? math.wrapAngle(Math.atan2(goal.x - truck.body.x, goal.z - truck.body.z) - truck.body.heading) : 0;
  const lost = now.storm >= 0.45;
  return {
    title: `P${place} of ${state.entries.length}   Stage ${state.stage + 1}/${race.STAGES}`,
    big: `${Math.round(physics.speed(truck.body) * 3.6)} km/h`,
    arrow: goal ? (-conditions.compassReading(angle, now) * 180) / Math.PI : undefined,
    rows: [
      { label: "Time", value: clockTime(race.rallyTime(state, entry)) },
      { label: `Waypoint ${Math.min(entry.next + 1, desert.waypoints.length)}/${desert.waypoints.length}`, value: lost ? "? m" : `${Math.round(away)} m`, warn: lost },
      { label: "Fuel", value: `${Math.round(truck.fuel * 100)}%`, level: truck.fuel, warn: truck.fuel < 0.25 },
      { label: "Damage", value: `${Math.round(truck.damage * 100)}%`, level: truck.damage, warn: truck.damage > 0.4 },
      { label: "Motor heat", value: truck.overheated ? "TOO HOT" : "", level: truck.motorHeat, warn: truck.motorHeat > 0.85 },
      { label: "Ground", value: map.softnessAt(desert, truck.body.x, truck.body.z) > 0.5 ? "soft sand" : "hard" },
      { label: now.part, value: `${now.heat} °C${now.storm > 0.2 ? ", sandstorm" : ""}` },
      { label: "Missed waypoints", value: String(entry.missed), warn: entry.missed > 0 },
    ],
    message: message(state, entry, place),
  };
}

function message(state: race.Rally, entry: race.Entry, place: number): string | undefined {
  const { truck } = entry;
  if (state.done) return `Rally finished P${place}   ${clockTime(entry.total)}\nMenu button or Esc: back to the menu`;
  if (state.rest > 0) return `Stage done. You are P${place}\nNext stage in ${Math.ceil(state.rest)}`;
  if (state.countdown > 0) return state.countdown > 3 ? `Stage ${state.stage + 1}: ${state.conditions.part}` : String(Math.ceil(state.countdown));
  if (entry.stageTime !== null) return `Stage time ${clockTime(entry.stageTime)}`;
  if (entry.refuelling) return "Refuelling...";
  if (truck.repairing) return "Repairing...";
  if (truck.fuel === 0) return "No fuel";
  if (truck.damage > 0.6) return "Stop and hold X to repair";
  return state.time < 1 ? "GO!" : undefined;
}
