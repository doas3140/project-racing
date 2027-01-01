import type { Car } from '../../driving-physics/car/car.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import { open, service, type PitStop } from './pit-stop.ts'

/** 100 km/h, in meters per second. */
const SPEED_LIMIT = 28
const BRAKES = 26, PUSH = 14, SAY_IT = 180, MERGE = 30

/** Near the entry, a player who steers to the right wants to go in, so the autopilot lets go. */
export const wantsIn = (stop: PitStop, track: map.Track, along: number, steer: number) => stop.near && steer > 0.15 && map.fromLine(track, along) > track.pitLane!.entry[0] - 15

/** A car that drives into the lane at the entry is taken over. useless: there is nothing to change any more. wants: this player really wants to go in. */
export function enter(stop: PitStop, track: map.Track, car: Car, near: number, useless: boolean, wants = true) {
  const pit = track.pitLane
  if (!pit || stop.lane) { stop.near = false; return }
  const place = map.locate(track, car.x, car.z, near), along = map.fromLine(track, place.along)
  stop.near = !useless && along > pit.entry[0] - SAY_IT && along < pit.entry[1]
  if (!stop.near || !wants || along < pit.entry[0] || place.offset < track.halfWidth + 0.4 || car.speed < 1 || car.spinning > 0 || car.wrecked > 0) return
  stop.near = false; stop.choosing = 0
  stop.lane = { step: 'in', along, offset: place.offset }
}

/** Drives a car through the lane: into the box of this player, and out again when the crew is done. choices: the player decides what the crew does. */
export function drive(stop: PitStop, track: map.Track, car: Car, player: number, choices: boolean, dt: number) {
  const pit = track.pitLane, { lane } = stop
  if (!lane) return
  if (!pit || car.wrecked > 0) { leave(stop); return }
  const box = pit.boxes[player], left = box - lane.along, before = car.speed
  let speed = Math.max(0, car.speed), goal = pit.lane
  if (lane.step === 'in') {
    const allowed = Math.min(SPEED_LIMIT, Math.sqrt(2 * BRAKES * Math.max(0, left)))
    speed = Math.max(0.5, math.approach(speed, allowed, (speed > allowed ? 45 : PUSH) * dt))
    if (left < 32) goal = pit.box
    if (left < 0.1) { lane.step = 'standing'; speed = 0; if (choices) open(stop); else service(stop) }
  } else if (lane.step === 'standing') {
    speed = 0
    if (stop.choosing <= 0 && !stop.next) lane.step = 'out'
  } else {
    const merging = lane.along > pit.to - MERGE
    speed = math.approach(speed, merging ? 99 : Math.max(SPEED_LIMIT, speed), PUSH * dt)
    if (merging) goal = track.halfWidth - 2
  }
  const sideways = math.clamp((goal - lane.offset) * 2.2, -0.3 * speed, 0.3 * speed)
  lane.along += speed * dt
  lane.offset += sideways * dt
  const at = map.placeAt(track, lane.along, lane.offset), way = at.heading - Math.atan2(sideways, Math.max(speed, 3))
  const turn = lane.step === 'standing' ? 0 : math.wrapAngle(way - car.heading) * (1 - Math.exp(-9 * dt))
  Object.assign(car, {
    x: at.x, z: at.z, heading: math.wrapAngle(car.heading + turn), vx: Math.sin(way) * speed, vz: Math.cos(way) * speed, speed, push: (speed - before) / dt,
    turn: turn / dt, steer: math.clamp(-turn / dt), slide: 0, bump: 0, onGrass: false, spinning: 0, cheer: 0, wheelTurn: (car.wheelTurn + speed / 0.47 * dt) % (Math.PI * 2),
  })
  if (lane.step === 'out' && (lane.offset < track.halfWidth - 1 || lane.along > pit.to)) { leave(stop); car.safe = Math.max(car.safe, 1) }
}

/** Gives the car back to the player. */
export function leave(stop: PitStop) { Object.assign(stop, { lane: null, choosing: 0, changing: 0, next: null }) }
