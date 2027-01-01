import type { Input } from "../../controls/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as car from "../car/api";
import * as conditions from "../conditions/api";
import * as map from "../map/api";

export interface Computer {
  skill: number;
  /** Where the driver is heading now, measured to the left of the middle. */
  lane: number;
  /** A small personal offset, so the pack does not drive in one line. */
  habit: number;
}

/** Another car as this driver sees it: how far ahead, and how far to the left of the road's middle. */
export interface Neighbor {
  ahead: number;
  left: number;
  speed: number;
}

export function computerInput(
  driver: Computer,
  vehicle: car.Car,
  place: math.Place,
  neighbors: Neighbor[],
  now: conditions.Conditions,
  racing: boolean,
  dt: number,
): Input {
  const { body } = vehicle;
  const speed = physics.speed(body);
  let wanted = racing ? conditions.bestLine(now) + driver.habit : 0;
  const free = (lane: number) => !neighbors.some((n) => Math.abs(n.left - lane) < 2.6 && n.ahead > -7 && n.ahead < 9);

  // Stay in the draft of a faster car, and swing out to pass a slower one.
  const inFront = neighbors.filter((n) => n.ahead > 4 && n.ahead < 32 && Math.abs(n.left - place.left) < 3).sort((a, b) => a.ahead - b.ahead)[0];
  if (racing && inFront) {
    const closing = speed - inFront.speed;
    if (inFront.ahead > 14 || closing < 0.8) wanted = inFront.left;
    else wanted = [inFront.left + 3.2, inFront.left - 3.2].find((lane) => Math.abs(lane) < 8 && free(lane)) ?? inFront.left;
  }
  // Do not turn into a car alongside.
  const way = Math.sign(wanted - driver.lane);
  if (neighbors.some((n) => Math.abs(n.ahead) < 6.5 && Math.sign(n.left - place.left) === way && Math.abs(n.left - place.left) < 3.4)) wanted = place.left;
  driver.lane = math.approach(driver.lane, math.clamp(wanted, -7.5, 8), dt * 2.2);

  const goal = math.pointAt(map.oval, place.along + 12 + speed * 0.35, driver.lane);
  const turn = math.wrapAngle(Math.atan2(goal.x - body.x, goal.z - body.z) - body.heading);
  const pace =
    driver.skill *
    math.safeSpeed(map.oval, place.along, 7, 130, (curve) =>
      curve < 0.003 ? 200 : Math.sqrt(car.gripAt(vehicle, map.oval.length / 4, driver.lane, now) / curve),
    );
  const tooClose = inFront !== undefined && inFront.ahead < 7 && speed > inFront.speed + 1;
  return {
    steer: math.clamp(-turn * 4.5, -1, 1),
    throttle: speed < pace && !tooClose ? 1 : 0,
    brake: speed > pace + 2 ? 0.4 : 0,
    boost: false,
    action: false,
  };
}
