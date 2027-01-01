import * as math from '../../math/api.ts'
import * as physics from '../../physics/api.ts'
import * as help from '../driving-help/api.ts'
import * as aerodynamics from './aerodynamics/api.ts'
import { KINDS } from '../../games/api.ts'
import type * as kinds from './kinds/api.ts'
import * as tires from './tires/api.ts'

const WHEELBASE = 2.1, BRAKE_GRIP = 2.2, REVERSE_SPEED = 11, REVERSE_PUSH = 13, MAX_STEER = 0.5, DRIFT_ANGLE = 0.24
/** In a full slipstream this share of the air is gone, and the car gets this extra push, in meters per second every second. */
const LESS_AIR = 0.42, PULL = 2.5
/** The car is this much longer than the parts were drawn. */
export const LONGER = 1.3
/** A car that is hit hard spins around once in this many seconds, and nobody can steer it. */
export const SPIN_SECONDS = 1.2
const NOTHING: Pedals = { gas: 0, brake: 0, steer: 0 }, SPIN_GRIP = 0.3

/** What the player asks for. gas and brake from 0 to 1, steer from -1 (left) to 1 (right). */
export type Pedals = { gas: number, brake: number, steer: number }

/** heading 0 looks along +z. slide: 0 holding the road to 1 sliding. bump: how hard it just hit something.
 * spinning: seconds until a spin ends, spin: which way (1 or -1), safe: seconds in which it cannot spin out or break, cheer: seconds to celebrate a good hit.
 * damage: 0 is new, 1 is broken. burning: seconds until it blows up, wrecked: seconds until it comes back.
 * wear: of the tires, 0 is new and 1 is worn out.
 * y, vy: how high it is and how fast it goes up. air: seconds since it left the ground. pitch: nose up, roll: right side up, in radians.
 * slipstream: how much it hides from the wind behind another car, from 0 to 1. */
export type Car = {
  kind: kinds.CarKind
  x: number, z: number, vx: number, vz: number, heading: number
  steer: number, speed: number, push: number, turn: number, slide: number, bump: number, wheelTurn: number, onGrass: boolean
  tire: tires.Tire, wear: number, wing: aerodynamics.Wing, fogLights: boolean
  spinning: number, spin: number, safe: number, cheer: number
  damage: number, burning: number, wrecked: number
  y: number, vy: number, air: number, pitch: number, roll: number, slipstream: number
}

export const create = (x: number, z: number, heading: number, kind: kinds.CarKind = 'formula'): Car => ({
  kind, x, z, heading, vx: 0, vz: 0, steer: 0, speed: 0, push: 0, turn: 0, slide: 0, bump: 0, wheelTurn: 0, onGrass: false, tire: 'dry', wear: 0, wing: KINDS[kind].DRIVING.wing, fogLights: false,
  spinning: 0, spin: 0, safe: 0, cheer: 0,
  damage: 0, burning: 0, wrecked: 0,
  y: 0, vy: 0, air: 0, pitch: 0, roll: 0, slipstream: 0,
})

/** Everything around the car that changes how it drives. */
export type Around = { wetness: number, snow: number, asphaltTemperature: number, airTemperature: number, wind: { x: number, z: number }, onGrass: boolean, power: number, road: help.Road, autopilot: number }

export function step(car: Car, pedals: Pedals, around: Around, dt: number) {
  const { mass, power, bestPush, bestBrakes, tireGrip, fastestTurn, soft } = KINDS[car.kind].DRIVING
  const spinning = car.spinning > 0
  if (spinning) pedals = NOTHING
  const fx = Math.sin(car.heading), fz = Math.cos(car.heading)              // forward
  let forward = car.vx * fx + car.vz * fz, side = car.vz * fx - car.vx * fz  // side is positive to the right
  const speed = Math.abs(forward)
  car.onGrass = around.onGrass
  // Quicker turn-in, even faster release and countersteer.
  const unwinding = pedals.steer * car.steer <= 0 || Math.abs(pedals.steer) < Math.abs(car.steer)
  car.steer = math.approach(car.steer, pedals.steer, dt * (unwinding ? 16 : 8))

  // How much the tires can hold, as an acceleration
  const density = physics.airDensity(around.airTemperature)
  const headwind = -(around.wind.x * fx + around.wind.z * fz)
  const air = aerodynamics.forces(car.wing, forward + headwind, density)
  const worn = tires.worn(car.wear), hold = worn * tires.grip(car.tire, around.wetness, around.asphaltTemperature, around.snow) * (around.onGrass ? 0.76 : 1)
  const touch = car.air > 0.12 ? 0 : 1                                         // In the air the wheels do nothing
  const grip = touch * tireGrip * hold * (physics.GRAVITY + air.downforce / mass)

  // Forwards and backwards
  const missing = around.onGrass ? 0 : 1 - worn * (1 - tires.missing(car.tire, around.wetness, around.asphaltTemperature, around.snow))
  let push = 0
  if (pedals.gas > 0) push += pedals.gas * (around.onGrass ? 0.8 : 1) * around.power * tires.traction(missing) * Math.min(bestPush, power / mass / Math.max(speed, 1))
  // A light press already brakes hard, so a tap is enough.
  if (pedals.brake > 0) push -= forward > 0.5 ? Math.sqrt(pedals.brake) * bestBrakes : forward > -REVERSE_SPEED ? pedals.brake * REVERSE_PUSH : 0
  if (pedals.gas > 0) push += pedals.gas * PULL * car.slipstream
  push = math.clamp(push, -grip * BRAKE_GRIP, grip)                          // Brakes hold better than real ones, for fun
  car.push = push
  const rolling = touch * (around.onGrass ? math.mix(0.5, 3 + 0.03 * speed * speed, soft) : 0.5) * math.clamp(forward, -1, 1)
  const airPush = speed < 1 ? 0 : air.drag / mass * (1 - LESS_AIR * car.slipstream)
  forward += (push - rolling - airPush) * dt
  if (pedals.gas === 0 && pedals.brake === 0 && Math.abs(forward) < 0.15) forward = 0

  // Turning. At low speed the wheels decide, at high speed the grip does.
  // Arcade lateral reserve. Hard braking still costs more grip than accelerating.
  const reserve = 1 + 0.37 * math.smoothstep(14, 43, speed) * (1 - 0.9 * pedals.gas * math.smoothstep(34, 58, speed))
  const sideGrip = reserve * (grip - (push < 0 ? 0.28 : 0.16) * Math.min(Math.abs(push), grip)) * (spinning ? SPIN_GRIP : 1)
  // The wrong tires still turn the car like the right ones, but they cannot hold it. So it drifts.
  const loose = math.smoothstep(0.04, 0.25, missing), steerHold = math.mix(hold, hold / (1 - missing), loose), steerGrip = sideGrip * steerHold / hold
  const wheels = forward / WHEELBASE * Math.tan(MAX_STEER), limit = Math.min(fastestTurn * Math.sqrt(steerHold), steerGrip * 0.97 / Math.max(Math.abs(forward), 1))
  const slip = speed > 3 ? Math.atan2(side, speed) : 0
  let turn = help.steer(-car.steer * math.clamp(wheels, -limit, limit), around.road, forward, around.autopilot)
  turn = math.clamp(turn, -limit, limit)
  // A loose car may point away from where it goes before it straightens itself
  const beyond = Math.sign(slip) * Math.max(0, Math.abs(slip) - DRIFT_ANGLE * loose)
  turn -= math.clamp(beyond * math.mix(1.6, 2.6, loose), -0.65 - 0.6 * loose, 0.65 + 0.6 * loose)                                                     // the car straightens itself
  car.turn = spinning ? car.spin * 4 * Math.PI / SPIN_SECONDS * car.spinning / SPIN_SECONDS : math.ease(car.turn, turn, unwinding ? 32 : 26, dt)   // Fast at first, exactly one turn in all
  car.heading = math.wrapAngle(car.heading + car.turn * dt)

  // The car turned under its own movement. The tires pull that movement back in line, as far as they can.
  const angle = car.turn * dt, turned = forward * Math.cos(angle) + side * -Math.sin(angle), drift = side * Math.cos(angle) + forward * Math.sin(angle)
  forward = turned
  side = math.approach(drift, 0, sideGrip * dt)
  const over = Math.abs(side)
  forward -= math.clamp(over * 0.5, 0, 6) * dt * Math.sign(forward)          // sliding costs speed
  car.slide = math.ease(car.slide, math.clamp((over - 0.6) / 4), 10, dt)

  // Side wind pushes a fast car around a little
  side += (around.wind.z * fx - around.wind.x * fz) * 0.05 * math.clamp(speed / 20) * dt

  const gx = Math.sin(car.heading), gz = Math.cos(car.heading)
  car.vx = gx * forward - gz * side
  car.vz = gz * forward + gx * side
  car.x += car.vx * dt
  car.z += car.vz * dt
  car.speed = forward
  car.wheelTurn = (car.wheelTurn + forward / 0.47 * dt) % (Math.PI * 2)
  car.bump = math.ease(car.bump, 0, 5, dt)
  car.spinning = Math.max(0, car.spinning - dt); car.safe = Math.max(0, car.safe - dt); car.cheer = Math.max(0, car.cheer - dt)
}
