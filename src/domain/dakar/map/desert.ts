import * as math from "../../math/api";

export interface Rock {
  x: number;
  z: number;
  size: number;
}

/** One stage of the rally. It never changes, so it is made again from its seed when needed. */
export interface Desert {
  seed: number;
  start: math.Point & { heading: number };
  waypoints: math.Point[];
  depot: math.Point;
  rocks: Rock[];
}

export const WAYPOINT_REACH = 18;
export const DEPOT_REACH = 14;
const WAYPOINTS = 6;
const made = new Map<number, Desert>();

export function desertOf(seed: number): Desert {
  const known = made.get(seed);
  if (known) return known;
  const desert = makeDesert(seed);
  made.set(seed, desert);
  return desert;
}

function makeDesert(seed: number): Desert {
  const dice = { seed };
  const waypoints: math.Point[] = [];
  let at = { x: 0, z: 0 };
  let heading = 0;
  for (let i = 0; i < WAYPOINTS; i++) {
    heading = math.clamp(heading + math.rollBetween(dice, -1, 1), -1.3, 1.3);
    const distance = math.rollBetween(dice, 300, 430);
    at = { x: at.x + Math.sin(heading) * distance, z: at.z + Math.cos(heading) * distance };
    waypoints.push(at);
  }
  const half = waypoints[2]!;
  const depot = { x: half.x + 26, z: half.z + 10 };
  const rocks: Rock[] = [];
  const path = [{ x: 0, z: 0 }, ...waypoints];
  for (let i = 0; i < 420; i++) {
    const leg = Math.floor(math.roll(dice) * WAYPOINTS);
    const t = math.roll(dice);
    const a = path[leg]!;
    const b = path[leg + 1]!;
    const rock = {
      x: math.mix(a.x, b.x, t) + math.rollBetween(dice, -150, 150),
      z: math.mix(a.z, b.z, t) + math.rollBetween(dice, -150, 150),
      size: math.rollBetween(dice, 0.7, 2.6),
    };
    const clear = [...path, depot].every((p) => Math.hypot(p.x - rock.x, p.z - rock.z) > 30);
    if (clear) rocks.push(rock);
  }
  const first = waypoints[0]!;
  return { seed, start: { x: 0, z: 0, heading: Math.atan2(first.x, first.z) }, waypoints, depot, rocks };
}

/** Long dunes with smaller ridges on top. */
export function heightAt(desert: Desert, x: number, z: number): number {
  const dunes = math.noise(x / 130, z / 130, desert.seed) ** 1.4 * 34;
  const ridges = math.noise(x / 32, z / 32, desert.seed + 1) * 7;
  return dunes + ridges;
}

/** 0 is hard ground, 1 is deep soft sand. */
export function softnessAt(desert: Desert, x: number, z: number): number {
  return math.clamp((math.noise(x / 85, z / 85, desert.seed + 2) - 0.42) * 3.2, 0, 1);
}
