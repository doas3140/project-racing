import * as wind from '../conditions/weather/wind/api.ts'
import type { Conditions } from '../conditions/conditions.ts'
import * as map from '../map/api.ts'
import * as cars from './car/api.ts'
import * as damage from './car/damage/api.ts'
import * as crashing from './crashing/api.ts'
import * as help from './driving-help/api.ts'
import * as hills from './hills/api.ts'
import * as slipstream from './slipstream/api.ts'

/** One small step of time for all cars. `near` is each car's index on the track, and `power` how strong its engine may be. `autopilot`: how much help with steering, from 0 to 1. `inPit`: the pit stop moves this car, and nobody can hit it. `ghost`: it drives, but nobody can hit it. `wetness`: of the road right here, if it is wetter than everywhere else. */
export function step(all: { car: cars.Car, pedals: cars.Pedals, near: number, power: number, autopilot: number, inPit?: boolean, ghost?: boolean, wetness?: number }[], track: map.Track, conditions: Conditions, seconds: number, dt: number) {
  const flow = wind.airflow(conditions.weather.wind, conditions.weather.windDirection, seconds)
  const everyone = all.map(({ car }) => car)
  for (const { car, pedals, near, power, autopilot, inPit, wetness = 0 } of all) {
    if (car.wrecked > 0) {
      damage.rollOut(car, dt)
      if (track.ground) hills.follow(car, track.ground, dt)
      continue
    }
    if (inPit) { damage.burn(car, dt); continue }
    slipstream.update(car, everyone, dt)
    const place = map.locate(track, car.x, car.z, near), { index, offset } = place
    const road = help.look(track, index, car.heading, car.speed, offset)
    cars.step(car, pedals, {
      wetness: Math.max(conditions.road.wetness, wetness), snow: conditions.road.snow, asphaltTemperature: conditions.road.temperature, airTemperature: conditions.forecast.temperature,
      wind: flow, onGrass: Math.abs(offset) > track.halfWidth + 1.6 && !map.inPitLane(track, place) && !map.inShortcut(track, car), power: power * damage.power(car),
      road, autopilot,
    }, dt)
    if (track.ground) hills.follow(car, track.ground, dt)
    damage.burn(car, dt)
  }
  const solid = all.filter(({ car, inPit, ghost }) => !car.wrecked && !inPit && !ghost)
  for (let i = 0; i < solid.length; i++) for (let k = i + 1; k < solid.length; k++) crashing.crash(solid[i].car, solid[k].car)
  if (track.rocks) for (const { car } of solid) crashing.hitRocks(car, track.rocks)
  if (track.solids) for (const { car } of solid) crashing.hitRocks(car, track.solids)
  for (const { car, near } of all) stayInside(car, track, near)
}

// The fence pushes the car back and lets it slide along.
function stayInside(car: cars.Car, track: map.Track, near: number) {
  const { index, offset } = map.locate(track, car.x, car.z, near), limit = track.wall - 1.1
  if (Math.abs(offset) <= limit) return
  const outside = Math.sign(offset), nx = -track.dz[index] * outside, nz = track.dx[index] * outside
  const deep = Math.abs(offset) - limit
  car.x -= nx * deep; car.z -= nz * deep
  const into = car.vx * nx + car.vz * nz
  if (into <= 0) return
  car.vx -= nx * into * 1.25; car.vz -= nz * into * 1.25
  car.vx *= 1 - Math.min(0.7, into * 0.065); car.vz *= 1 - Math.min(0.7, into * 0.065)
  damage.hurt(car, into, 0.5)
  car.bump = Math.max(car.bump, into)
}


