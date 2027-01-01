import type { Input } from "../../controls/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import type { Conditions } from "../conditions/api";
import * as map from "../map/api";

export interface Truck {
  body: physics.Body;
  /** From 0 to 1. Without fuel the truck only crawls. */
  fuel: number;
  /** From 0 to 1. Rocks and hard landings break the suspension. */
  damage: number;
  /** Motor temperature, from 0 to 1. At 1 it loses power until it cools down. */
  motorHeat: number;
  overheated: boolean;
  flying: boolean;
  repairing: boolean;
  steer: number;
  effort: number;
}

export const SIZE: physics.Size = { width: 2.3, length: 4.8 };
const POWER = 330;
const SAFE_LANDING = 8;

export function newTruck(x: number, z: number, heading: number, y: number): Truck {
  return { body: physics.bodyAt(x, z, heading, y), fuel: 1, damage: 0, motorHeat: 0.2, overheated: false, flying: false, repairing: false, steer: 0, effort: 0 };
}

export function driveTruck(truck: Truck, input: Input, desert: map.Desert, now: Conditions, dt: number): void {
  const { body } = truck;
  const speed = physics.speed(body);
  const soft = map.softnessAt(desert, body.x, body.z);

  truck.repairing = input.action && speed < 1 && !truck.flying && truck.damage > 0;
  if (truck.repairing) truck.damage = Math.max(0, truck.damage - dt * 0.09);

  const throttle = truck.repairing ? 0 : input.throttle;
  truck.fuel = Math.max(0, truck.fuel - (throttle * (1 + soft * 0.9) * dt) / 64);
  heatMotor(truck, throttle, speed, soft, now, dt);

  let power = POWER * (1 - 0.55 * truck.damage) * (truck.overheated ? 0.45 : 1);
  if (truck.fuel === 0) power *= 0.12;
  truck.effort = throttle;
  truck.steer = math.approach(truck.steer, input.steer, dt * 4);

  const before = map.heightAt(desert, body.x, body.z);
  const grip = truck.flying ? 0 : math.mix(11, 6.5, soft);
  physics.drive(
    body,
    {
      thrust: truck.flying ? 0 : throttle * Math.min(math.mix(9, 7, soft), power / Math.max(speed, 1)),
      brake: truck.flying ? 0 : input.brake * 11,
      drag: truck.flying ? 0.0005 : 0.003,
      roll: truck.flying ? 0 : math.mix(0.04, 0.17, soft),
      steer: truck.steer * math.mix(0.55, 0.2, Math.min(1, speed / 40)),
      grip,
      wheelbase: 2.9,
    },
    dt,
  );

  const ground = map.heightAt(desert, body.x, body.z);
  const rise = (ground - before) / dt;
  if (!truck.flying) pullDownhill(body, desert, dt);
  const landing = physics.fall(body, ground, rise, dt);
  truck.flying = body.y > ground + 0.25;
  if (landing > SAFE_LANDING) truck.damage = Math.min(1, truck.damage + (landing - SAFE_LANDING) * 0.035);
  hitRocks(truck, desert);
}

function heatMotor(truck: Truck, throttle: number, speed: number, soft: number, now: Conditions, dt: number): void {
  // Air from driving cools the motor. Deep sand and a hot day heat it up.
  const heating = throttle * (0.055 + soft * 0.045 + Math.max(0, now.heat - 20) * 0.0018);
  const cooling = 0.03 + Math.min(1, speed / 30) * 0.04 + (1 - throttle) * 0.05;
  truck.motorHeat = math.clamp(truck.motorHeat + (heating - cooling) * dt, 0.1, 1);
  if (truck.motorHeat >= 1) truck.overheated = true;
  if (truck.motorHeat < 0.6) truck.overheated = false;
}

function pullDownhill(body: physics.Body, desert: map.Desert, dt: number): void {
  const here = 1.5;
  const slopeX = (map.heightAt(desert, body.x + here, body.z) - map.heightAt(desert, body.x - here, body.z)) / (2 * here);
  const slopeZ = (map.heightAt(desert, body.x, body.z + here) - map.heightAt(desert, body.x, body.z - here)) / (2 * here);
  const along = slopeX * Math.sin(body.heading) + slopeZ * Math.cos(body.heading);
  const pull = -physics.GRAVITY * 0.55 * math.clamp(along, -0.8, 0.8) * dt;
  // A truck standing still holds itself on its brakes.
  if (physics.speed(body) < 0.4) return;
  body.vx += Math.sin(body.heading) * pull;
  body.vz += Math.cos(body.heading) * pull;
}

function hitRocks(truck: Truck, desert: map.Desert): void {
  const { body } = truck;
  for (const rock of desert.rocks) {
    const dx = body.x - rock.x;
    const dz = body.z - rock.z;
    const reach = rock.size + 1.1;
    if (Math.abs(dx) > reach || Math.abs(dz) > reach) continue;
    const distance = Math.hypot(dx, dz);
    if (distance >= reach || distance === 0) continue;
    // Flying over a rock is fine.
    if (body.y > map.heightAt(desert, rock.x, rock.z) + rock.size * 1.1) continue;
    const hit = physics.hitSolid(body, dx / distance, dz / distance, reach - distance);
    if (hit > 3) truck.damage = Math.min(1, truck.damage + hit * 0.018);
  }
}
