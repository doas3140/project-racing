import type { Input } from "../../controls/api";
import type * as map from "../map/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import type { Conditions } from "../conditions/api";
import { tireGrip, wearTires, type Tires } from "./tires";

export interface Car {
  body: physics.Body;
  tires: Tires;
  /** Energy for overtaking, from 0 to 1. Braking fills it. */
  battery: number;
  boosting: boolean;
  /** Front wing damage, from 0 to 1. A broken wing gives less downforce. */
  damage: number;
  steer: number;
  effort: number;
}

export const SIZE: physics.Size = { width: 2, length: 5.2 };
const POWER = 700;
const DRAG = 0.00166;
const PIT_SPEED = 22;

export function newCar(x: number, z: number, heading: number): Car {
  return { body: physics.bodyAt(x, z, heading), tires: { kind: "soft", wear: 0 }, battery: 0.5, boosting: false, damage: 0, steer: 0, effort: 0 };
}

/** Downforce: the faster the car goes, the harder the air presses it on the road. */
export function gripAt(car: Car, speed: number, conditions: Conditions): number {
  const downforce = 0.0055 * speed ** 2 * (1 - 0.6 * car.damage);
  return Math.min(40, 14 + downforce) * tireGrip(car.tires, conditions.wetness);
}

/** The fastest speed at which the car can still follow a bend. */
export function bendSpeed(car: Car, curve: number, conditions: Conditions): number {
  const hold = tireGrip(car.tires, conditions.wetness);
  const spare = curve - 0.0055 * (1 - 0.6 * car.damage) * hold;
  const limited = spare > 0 ? Math.sqrt((14 * hold) / spare) : Infinity;
  return Math.min(limited, curve > 0 ? Math.sqrt((40 * hold) / curve) : Infinity);
}

export function driveCar(car: Car, input: Input, ground: map.Ground, conditions: Conditions, dt: number): void {
  const speed = physics.speed(car.body);
  const grass = ground === "grass";
  const grip = gripAt(car, speed, conditions) * (grass ? 0.4 : 1);

  car.boosting = input.boost && car.battery > 0 && input.throttle > 0.2 && !grass;
  if (car.boosting) car.battery = Math.max(0, car.battery - dt / 6);
  else if (input.brake > 0.1 && speed > 15) car.battery = Math.min(1, car.battery + (input.brake * dt) / 7);

  const tooFast = ground === "pit" && speed > PIT_SPEED;
  const power = POWER * (car.boosting ? 1.4 : 1);
  car.effort = input.throttle;
  car.steer = math.approach(car.steer, input.steer, dt * 5);
  const slide = physics.drive(
    car.body,
    {
      thrust: tooFast ? 0 : input.throttle * Math.min(13, grip, power / Math.max(speed, 1)),
      brake: Math.max(input.brake, tooFast ? 0.6 : 0) * Math.min(30, grip * 1.1),
      drag: DRAG,
      roll: grass ? 0.35 : 0.01,
      steer: car.steer * math.mix(0.42, 0.09, Math.min(1, speed / 75)),
      grip,
      wheelbase: 3.4,
    },
    dt,
  );
  wearTires(car.tires, conditions, speed, slide, dt);
}
