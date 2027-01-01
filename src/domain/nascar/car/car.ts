import type { Input } from "../../controls/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as conditions from "../conditions/api";
import * as map from "../map/api";

export interface Car {
  body: physics.Body;
  /** Bent metal, from 0 to 1. It costs power and makes the car less slippery in the air. */
  damage: number;
  /** 0 is new, 1 is finished. */
  wear: number;
  /** How much another car's hole in the air helps, from 0 to 1. */
  draft: number;
  steer: number;
  effort: number;
}

export const SIZE: physics.Size = { width: 2, length: 4.9 };
const POWER = 800;
const DRAG = 0.00214;

export function newCar(x: number, z: number, heading: number): Car {
  return { body: physics.bodyAt(x, z, heading), damage: 0, wear: 0, draft: 0, steer: 0, effort: 0 };
}

/** A heavy car without downforce: only the tires and the leaning road hold it. */
export function gripAt(car: Car, along: number, left: number, now: conditions.Conditions): number {
  return (19 + map.banking(along) * 9.5) * conditions.lineGrip(now, left) * (1 - 0.2 * car.wear);
}

export function driveCar(car: Car, input: Input, place: math.Place, now: conditions.Conditions, limit: number, dt: number): void {
  const speed = physics.speed(car.body);
  const grip = gripAt(car, place.along, place.left, now);
  const tooFast = speed > limit;
  car.effort = input.throttle;
  car.steer = math.approach(car.steer, input.steer, dt * 3.5);
  const slide = physics.drive(
    car.body,
    {
      thrust: tooFast ? 0 : input.throttle * Math.min(8, (POWER * (1 - 0.3 * car.damage)) / Math.max(speed, 1)),
      brake: Math.max(input.brake, tooFast ? math.clamp((speed - limit) / 8, 0.1, 0.8) : 0) * 15,
      drag: DRAG * (1 + 0.25 * car.damage) * (1 - 0.3 * car.draft),
      roll: 0.004,
      steer: car.steer * math.mix(0.4, 0.065, Math.min(1, speed / 65)),
      grip,
      wheelbase: 2.8,
    },
    dt,
  );
  car.wear = Math.min(1, car.wear + ((1 + Math.min(slide, 6) * 0.5) * Math.min(1, speed / 50) * dt) / 300);
}

/** Keeps the car between the two walls. Returns how hard it hit one. */
export function touchWalls(car: Car, place: math.Place): number {
  const outside = -map.HALF_WIDTH + SIZE.width / 2 - place.left;
  const inside = place.left - (map.INSIDE_WALL - SIZE.width / 2);
  const depth = Math.max(outside, inside);
  if (depth <= 0) return 0;
  const way = outside > 0 ? 1 : -1;
  const hit = physics.hitSolid(car.body, Math.cos(place.heading) * way, -Math.sin(place.heading) * way, depth);
  // Scraping along the wall turns the car back along it and costs some speed.
  car.body.heading += math.wrapAngle(place.heading - car.body.heading) * 0.06;
  car.body.vx *= 0.998;
  car.body.vz *= 0.998;
  return hit;
}
