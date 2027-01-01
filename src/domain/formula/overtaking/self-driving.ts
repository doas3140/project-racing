import type { Road } from '../../conditions/road/road.ts'
import type { Car, Pedals } from '../../driving-physics/car/api.ts'
import * as tires from '../../driving-physics/car/tires/api.ts'
import * as help from '../../driving-physics/driving-help/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import type { Racer } from '../../race/api.ts'

/** Where a car is. offset: meters to the right of the middle. */
export type Seen = { car: Car, along: number, offset: number }
export const see = (all: readonly { car: Car, racer: Racer }[], track: map.Track): Seen[] =>
  all.map(({ car, racer }) => ({ car, along: racer.along, offset: map.locate(track, car.x, car.z, racer.index).offset }))

/** Meters from one car forward to another, on the shortest way around. Negative is behind. */
export const ahead = (from: number, to: number, track: map.Track) => ((to - from) % track.length + track.length * 1.5) % track.length - track.length / 2

/** How hard it drives through a corner with perfect grip, and how hard it brakes, in meters per second every second. */
const CORNER = 26, BRAKE = 22, LOOK_AHEAD = 220
/** Cars closer than this to each other's lane, in meters, are in the same lane. */
export const SAME_LANE = 2.5
/** It sees a car ahead from here, and stays this far behind it, in meters from middle to middle. */
const SEES = 45, STAYS_BEHIND = 7.2
/** Slower than this, in meters per second, a car is broken, and everybody drives around it. */
const BROKEN = 14, SEES_BROKEN = 90
/** The lane moves this fast, in meters per second. */
const SIDEWAYS = 9
/** The outermost lane, in meters from the middle. */
export const SIDE = 4.2
/** Next to another car it may go a bit further out. */
const EDGE = 5.4
/** A car next to another one, closer than this forwards and sideways, in meters. ROOM: so much space they leave each other, from middle to middle. */
const LONG = 6.5, WIDE = 4.4, ROOM = 3.7

/** The fastest speed that is still slow enough for every corner ahead. */
export function cornerSpeed(index: number, lane: number, grip: number, brave: number, brakes: number, track: map.Track) {
  const perMeter = track.count / track.length
  let wanted = Infinity
  for (let meters = 0; meters < LOOK_AHEAD; meters += 6) {
    const bend = track.bend[(index + Math.round(meters * perMeter)) % track.count]
    // A lane further inside has a smaller radius
    const radius = Math.max(8, 1 / Math.max(Math.abs(bend), 1e-4) + Math.sign(bend) * lane)
    wanted = Math.min(wanted, Math.sqrt(CORNER * grip * brave ** 2 * radius + 2 * BRAKE * brakes * grip * Math.max(0, meters - 6)))
  }
  return wanted
}

/** Is somebody right next to this car on that side? -1 is left, 1 is right. */
export const beside = (me: Seen, side: number, all: readonly Seen[], track: map.Track) => all.some(other => {
  if (other.car === me.car || other.car.wrecked > 0) return false
  const sideways = (other.offset - me.offset) * side
  return Math.abs(ahead(me.along, other.along, track)) < LONG && sideways > 0 && sideways < WIDE
})

/** Moves the lane towards where the car wants to be. It never pushes another car off the road, and goes around broken ones. */
export function moveLane(lane: number, goal: number, me: Seen, all: readonly Seen[], track: map.Track, dt: number) {
  for (const other of all) {
    if (other.car === me.car || other.car.wrecked > 0 || other.car.speed > BROKEN || other.car.speed > me.car.speed - 4) continue
    const meters = ahead(me.along, other.along, track)
    if (meters > 0 && meters < SEES_BROKEN && Math.abs(other.offset - goal) < SAME_LANE + 1) goal = other.offset > 0 ? -SIDE : SIDE
  }
  const way = Math.sign(goal - lane)
  let to = way && beside(me, way, all, track) ? lane : goal
  // Too close to somebody: both move apart
  for (const other of all) {
    const sideways = me.offset - other.offset
    if (other.car !== me.car && !other.car.wrecked && Math.abs(ahead(me.along, other.along, track)) < LONG && Math.abs(sideways) < ROOM) to = other.offset + (Math.sign(sideways) || 1) * ROOM
  }
  return math.approach(lane, math.clamp(to, -EDGE, EDGE), SIDEWAYS * dt)
}

/** The car drives itself along its lane: it steers, brakes for corners, and stays behind a car in the same lane.
 * brave: how close to the limit it drives, 1 is a very good driver. brakes: how late it brakes, 1 is normal. */
export function drive(me: Seen, index: number, lane: number, all: readonly Seen[], track: map.Track, road: Road, brave: number, brakes = 1): Pedals {
  const { car } = me, speed = Math.max(0, car.speed), grip = tires.worn(car.wear) * tires.grip(car.tire, road.wetness, road.temperature, road.snow)
  let wanted = cornerSpeed(index, lane, grip, brave, brakes, track)
  for (const other of all) {
    if (other.car === car || other.car.wrecked > 0) continue
    const meters = ahead(me.along, other.along, track)
    if (meters < 1 || meters > SEES || Math.abs(other.offset - me.offset) > SAME_LANE || (Math.abs(other.offset - lane) > SAME_LANE && meters > LONG)) continue
    wanted = Math.min(wanted, Math.max(0, other.car.speed + (meters - STAYS_BEHIND) * 0.9))
  }
  const steer = help.steerTo(car, map.placeAt(track, me.along + 7 + speed * 0.32, lane))
  return { gas: speed < wanted ? 1 : 0, brake: speed > wanted + 1 ? math.clamp((speed - wanted) / 10, 0.1, 1) : 0, steer }
}
