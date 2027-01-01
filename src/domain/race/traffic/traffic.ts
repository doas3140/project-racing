import * as cars from '../../driving-physics/car/api.ts'
import * as damage from '../../driving-physics/car/damage/api.ts'
import type { CarKind } from '../../driving-physics/car/kinds/api.ts'
import * as tires from '../../driving-physics/car/tires/api.ts'
import * as help from '../../driving-physics/driving-help/api.ts'
import * as map from '../../map/api.ts'
import type { Road } from '../../conditions/road/road.ts'
import * as race from '../api.ts'

/** A car that the computer drives. lane: meters to the right of the middle. pace: how fast it likes to go, in meters per second. */
export type Rival = { car: cars.Car, racer: race.Racer, lane: number, pace: number }

/** Every pack drives close together, so one crash can become a big one. from: which part of the lap the pack starts at. Each car: meters behind the first one, and its lane. */
const PACKS = [
  { from: 0.13, pace: 45, cars: [[0, -3.2], [4, 0.9], [13, -3.6], [17, 0.5]] },
  { from: 0.6, pace: 48, cars: [[0, 1.8], [5, -2.2], [14, 1.4]] },
] as const
export const COUNT = PACKS.reduce((sum, pack) => sum + pack.cars.length, 0)
/** They see a slower car this many meters ahead, but a spinning one much later. That makes the pile-ups. */
const SEES = 34, SEES_CRASH = 12, SAME_LANE = 2.7, STUCK_SECONDS = 2.5, FREE_SPACE = 16

export function create(track: map.Track, kind: CarKind): Rival[] {
  return PACKS.flatMap(pack => pack.cars.map(([back, lane]) => {
    const along = pack.from * track.length - back, place = map.placeAt(track, along, lane)
    const racer: race.Racer = { index: map.locate(track, place.x, place.z, -1).index, along, laps: [], lapStart: 0, finished: null, wrongWay: 0, stuck: 0 }
    return { car: cars.create(place.x, place.z, place.heading, kind), racer, lane, pace: pack.pace }
  }))
}

/** What a computer driver does: stay in its lane, or on another route for a while, and brake for what it sees. It slows down when the road is slippery. */
export function pedals({ car, racer, lane, pace }: Rival, everyone: readonly cars.Car[], track: map.Track, road: Road, route = { lane, pace: 1 }): cars.Pedals {
  const best = Math.max(...tires.TIRES.map(tire => tires.grip(tire, road.wetness, road.temperature, road.snow)))
  let wanted = pace * route.pace * (0.55 + 0.45 * best)
  const fx = Math.sin(car.heading), fz = Math.cos(car.heading)
  for (const other of everyone) {
    if (other === car || other.wrecked > 0) continue
    const x = other.x - car.x, z = other.z - car.z, ahead = x * fx + z * fz
    if (ahead < 1 || ahead > (other.spinning > 0 ? SEES_CRASH : SEES) || Math.abs(z * fx - x * fz) > SAME_LANE) continue
    wanted = Math.min(wanted, Math.max(0, other.speed + (ahead - 11) * 0.6))
  }
  const steer = help.steerTo(car, map.placeAt(track, racer.along + 9 + Math.max(0, car.speed) * 0.4, route.lane))
  return { gas: car.speed < wanted ? 1 : 0, brake: car.speed > wanted + 3 ? 0.25 : 0, steer }
}

/** After every step: count the way, and bring cars back that are wrecked, stuck, or look the wrong way. wrecks: who was wrecked before the step. */
export function update(rivals: Rival[], wrecks: boolean[], everyone: readonly cars.Car[], track: map.Track, road: Road, seconds: number, dt: number) {
  rivals.forEach((rival, i) => {
    const { car, racer } = rival
    race.follow(racer, track, car, Infinity, seconds, dt)
    if (car.wrecked > 0) return
    // They always have the right tires
    car.tire = tires.TIRES.reduce((a, b) => tires.grip(b, road.wetness, road.temperature, road.snow) > tires.grip(a, road.wetness, road.temperature, road.snow) ? b : a)
    racer.stuck = Math.abs(car.speed) < 3 || racer.wrongWay > 0 ? racer.stuck + dt : 0
    if (!wrecks[i] && racer.stuck < STUCK_SECONDS) return
    putBack(rival, everyone, track)
  })
}

// Back on the road like new, a bit further back where nobody is in the way, and already driving.
function putBack({ car, racer, lane, pace }: Rival, everyone: readonly cars.Car[], track: map.Track) {
  let along = racer.along, place = map.placeAt(track, along, lane)
  for (let tries = 0; tries < 20 && everyone.some(other => other !== car && Math.hypot(other.x - place.x, other.z - place.z) < FREE_SPACE); tries++) place = map.placeAt(track, along -= 8, lane)
  const speed = pace * 0.6
  damage.renew(car)
  Object.assign(car, place, { speed, vx: Math.sin(place.heading) * speed, vz: Math.cos(place.heading) * speed, turn: 0 })
  Object.assign(racer, { along, index: map.locate(track, place.x, place.z, -1).index, stuck: 0, wrongWay: 0 })
}
