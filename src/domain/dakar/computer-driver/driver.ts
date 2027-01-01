import type { Input } from "../../controls/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as car from "../car/api";
import type { Conditions } from "../conditions/api";
import * as map from "../map/api";

export interface Computer {
  /** How much risk the driver takes: 1 is flat out. */
  nerve: number;
  /** True from a big damage until the truck is good enough again. */
  repairs: boolean;
}

export function computerInput(driver: Computer, truck: car.Truck, goal: math.Point, desert: map.Desert, now: Conditions): Input {
  const { body } = truck;
  const speed = physics.speed(body);
  if (truck.damage > 0.7) driver.repairs = true;
  if (truck.damage < 0.35) driver.repairs = false;
  if (driver.repairs) return { steer: 0, throttle: 0, brake: physics.forwardSpeed(body) > 0.5 ? 1 : 0, boost: false, action: true };
  let way = Math.atan2(goal.x - body.x, goal.z - body.z);
  way += aroundRocks(body, way, desert);
  const turn = math.wrapAngle(way - body.heading);

  let pace = 34 * driver.nerve * (1 - 0.45 * now.storm) * (now.part === "night" ? 0.85 : 1);
  if (steepAhead(body, desert)) pace *= 0.62;
  if (Math.abs(turn) > 0.6) pace = Math.min(pace, 9);
  const saving = truck.motorHeat > 0.92 || truck.overheated ? 0.45 : 1;
  return {
    steer: math.clamp(-turn * 2.4, -1, 1),
    throttle: speed < pace ? saving : 0,
    brake: speed > pace + 3 ? 0.5 : 0,
    boost: false,
    action: false,
  };
}

/** How far to turn away from the nearest rock in the way. */
function aroundRocks(body: physics.Body, way: number, desert: map.Desert): number {
  const sin = Math.sin(way);
  const cos = Math.cos(way);
  let nearest = 45;
  let avoid = 0;
  for (const rock of desert.rocks) {
    const dx = rock.x - body.x;
    const dz = rock.z - body.z;
    const ahead = dx * sin + dz * cos;
    if (ahead < 0 || ahead > nearest) continue;
    const left = dx * cos - dz * sin;
    const room = rock.size + 3;
    if (Math.abs(left) > room) continue;
    nearest = ahead;
    avoid = Math.atan2(room - Math.abs(left) + 1, Math.max(ahead, 5)) * (left > 0 ? -1 : 1);
  }
  return avoid;
}

/** True when the ground drops away behind the next ridge. */
function steepAhead(body: physics.Body, desert: map.Desert): boolean {
  const height = (distance: number) =>
    map.heightAt(desert, body.x + Math.sin(body.heading) * distance, body.z + Math.cos(body.heading) * distance);
  return height(14) - height(28) > 4.2;
}
