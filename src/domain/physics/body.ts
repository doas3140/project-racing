import * as math from "../math/api";

/** Something that moves. Heading 0 looks along +z, and a growing heading turns left. */
export interface Body {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  heading: number;
}

/** What acts on a vehicle on its wheels. Everything is an acceleration in m/s². */
export interface Push {
  thrust: number;
  brake: number;
  /** Air drag, multiplied by speed squared. */
  drag: number;
  /** Rolling resistance, multiplied by speed. */
  roll: number;
  /** Steering angle in radians. Positive turns right. */
  steer: number;
  /** The most the tires can hold sideways. */
  grip: number;
  wheelbase: number;
}

export const GRAVITY = 9.81;
const REVERSE_SPEED = 7;

export function bodyAt(x: number, z: number, heading: number, y = 0): Body {
  return { x, y, z, vx: 0, vy: 0, vz: 0, heading };
}

export function forwardSpeed(body: Body): number {
  return body.vx * Math.sin(body.heading) + body.vz * Math.cos(body.heading);
}

export function speed(body: Body): number {
  return Math.hypot(body.vx, body.vz);
}

/** Moves a vehicle on its wheels. Returns how fast it slides sideways. */
export function drive(body: Body, push: Push, dt: number): number {
  let ahead = forwardSpeed(body);

  // Turning is limited by what the tires can hold, with a little extra so the car can slide.
  const wanted = (-ahead * Math.tan(push.steer)) / push.wheelbase;
  const most = (push.grip * 1.06) / Math.max(Math.abs(ahead), 1);
  body.heading = math.wrapAngle(body.heading + math.clamp(wanted, -most, most) * dt);

  const sin = Math.sin(body.heading);
  const cos = Math.cos(body.heading);
  ahead = body.vx * sin + body.vz * cos;
  const sideways = body.vx * cos - body.vz * sin;

  ahead += push.thrust * dt;
  ahead -= (push.drag * ahead * Math.abs(ahead) + push.roll * ahead) * dt;
  if (push.brake > 0) {
    if (ahead > 0.3) ahead = Math.max(0, ahead - push.brake * dt);
    else ahead = Math.max(-REVERSE_SPEED, ahead - Math.min(push.brake, 5) * dt);
  }

  const held = math.approach(sideways, 0, push.grip * dt);
  body.vx = sin * ahead + cos * held;
  body.vz = cos * ahead - sin * held;
  body.x += body.vx * dt;
  body.z += body.vz * dt;
  return Math.abs(held);
}

/** Lets a body fly and land on the ground. Returns how hard it landed, in m/s. */
export function fall(body: Body, ground: number, groundRise: number, dt: number): number {
  body.vy -= GRAVITY * dt;
  body.y += body.vy * dt;
  if (body.y > ground) return 0;
  const landing = Math.max(0, groundRise - body.vy);
  body.y = ground;
  body.vy = groundRise;
  return landing;
}
