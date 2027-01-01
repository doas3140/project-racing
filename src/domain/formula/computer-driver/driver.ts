import type { Input } from "../../controls/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as car from "../car/api";
import type { Conditions } from "../conditions/api";
import * as map from "../map/api";

export interface Computer {
  /** 1 drives at the limit, less is slower. */
  skill: number;
  /** The side of the road this driver prefers. */
  lane: number;
  /** The team number, which decides the pit box. */
  team: number;
}

/** Another car as this driver sees it. */
export interface Neighbor {
  ahead: number;
  left: number;
  speed: number;
}

const PIT_ENTRY = 21;
/** From here on, a car that wants to pit slows down for the pit lane. */
const PIT_BRAKING = -270;

/** The side of the car in front with the most room. */
function passingLane(inFront: Neighbor, neighbors: Neighbor[]): number {
  const sides = inFront.left > 0 ? [inFront.left - 3.6, inFront.left + 3.6] : [inFront.left + 3.6, inFront.left - 3.6];
  const free = (lane: number) => Math.abs(lane) < 6 && !neighbors.some((n) => n.ahead > -7 && n.ahead < 12 && Math.abs(n.left - lane) < 2.4);
  return sides.find(free) ?? inFront.left;
}

/** The best tires for the road as it is now. */
export function bestTires(conditions: Conditions): car.TireKind {
  return conditions.wetness > 0.45 ? "wet" : "hard";
}

export function wantsPit(vehicle: car.Car, conditions: Conditions): boolean {
  const wrong = (vehicle.tires.kind === "wet") !== (bestTires(conditions) === "wet");
  const clearly = Math.abs(conditions.wetness - 0.45) > 0.12;
  return vehicle.tires.wear > 0.7 || (wrong && clearly);
}

export function computerInput(
  driver: Computer,
  vehicle: car.Car,
  along: number,
  left: number,
  neighbors: Neighbor[],
  conditions: Conditions,
): Input {
  const { body } = vehicle;
  const speed = physics.speed(body);
  const at = map.fromLine(along);
  const box = map.boxOf(driver.team);
  const inPit = map.inPitLane(along, left);
  const pitting = wantsPit(vehicle, conditions) && at > PIT_BRAKING && at < box + 3;
  const inFront = neighbors.filter((n) => n.ahead > 0 && n.ahead < 10 + speed * 0.5 && Math.abs(n.left - left) < 2.6).sort((a, b) => a.ahead - b.ahead)[0];
  let lane = driver.lane;
  if (pitting && at > map.PIT.from) lane = at > box - 16 ? map.PIT.boxLane : map.PIT.lane;
  else if (inPit && at < map.PIT.to - 15) lane = map.PIT.lane;
  else if (inFront) lane = passingLane(inFront, neighbors);

  const goal = math.pointAt(map.circuit, along + 9 + speed * 0.32, lane);
  const turn = math.wrapAngle(Math.atan2(goal.x - body.x, goal.z - body.z) - body.heading);
  let pace = driver.skill * math.safeSpeed(map.circuit, along, 15, 190, (curve) => car.bendSpeed(vehicle, curve, conditions));
  if (pitting) {
    if (at < map.PIT.from) pace = Math.min(pace, Math.sqrt(PIT_ENTRY ** 2 + 2 * 11 * (map.PIT.from - at)));
    else pace = Math.min(pace, PIT_ENTRY, Math.sqrt(2 * 5 * Math.max(0, box - at)));
    if (at > box - 1.5) return { steer: 0, throttle: 0, brake: physics.forwardSpeed(body) > 0.2 ? 1 : 0, boost: false, action: false };
  }
  // Keep a gap to the car in front until there is room to pass.
  if (inFront && inFront.ahead < 7 + speed * 0.12) pace = Math.min(pace, inFront.speed - 0.5);
  return {
    steer: math.clamp(-turn * 3.2, -1, 1),
    throttle: speed < pace ? 1 : 0,
    brake: speed > pace + 1 ? math.clamp((speed - pace) / 6, 0.15, 1) : 0,
    boost: vehicle.battery > 0.4 && speed > 45 && pace > 75,
    action: false,
  };
}
