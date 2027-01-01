import * as cars from '../../driving-physics/car/api.ts'
import * as damage from '../../driving-physics/car/damage/api.ts'
import * as help from '../../driving-physics/driving-help/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import * as race from '../../race/api.ts'
import * as items from '../../race/items/api.ts'
import { BOXES } from '../boxes/api.ts'

type Driver = { car: cars.Car, racer: race.Racer, pocket: items.Pocket }
/** lane: meters to the right. luck and boxes decide the next surprise. wait: seconds before trying it. */
export type Rival = Driver & { lane: number, home: number, luck: number, boxes: number, wait: number }
export const COUNT = 6
export const COLORS = ['#19e5c1', '#ffda18', '#ff8823', '#91e52b', '#ba70ff', '#ff69af']

export function create(track: map.Track, slots: number[], random = Math.random): Rival[] {
  return Array.from({ length: COUNT }, (_, i) => {
    const { place, racer } = race.lineUp(track, slots[i])
    const lane = map.locate(track, place.x, place.z, racer.index).offset
    return { car: cars.create(place.x, place.z, place.heading, 'kart'), racer, pocket: items.createPocket(),
      lane, home: Math.sign(lane) * [4, 1, 2.5][Math.floor(i / 2)], luck: random(), boxes: 0, wait: 0 }
  })
}

export const power = ({ pocket }: Rival) => items.power(pocket)

function aim({ car, racer, lane, home, pocket, luck }: Rival, everyone: readonly cars.Car[], road: items.OnRoad, track: map.Track) {
  const box = pocket.holding ? null : items.nextBox(road, track, racer.along, lane)
  const goal = box ?? home + Math.sin(racer.along / 26 + luck * 10) * 0.9
  const obstacles: { offset: number, weight: number }[] = []
  function look(x: number, z: number, reach: number, weight: number) {
    if (Math.hypot(x - car.x, z - car.z) > reach) return
    const at = map.locate(track, x, z, racer.index + Math.round(reach / (2 * track.step)))
    const ahead = map.fromLine(track, at.along - racer.along)
    if (ahead >= -3 && ahead < reach) obstacles.push({ offset: at.offset, weight })
  }
  for (const oil of road.oils) look(oil.x, oil.z, 55, 24)
  for (const other of everyone) if (other !== car && !other.wrecked && other.speed <= car.speed + 3) look(other.x, other.z, 17, 7)
  if (!obstacles.length) return goal

  // A box is worth a little bump, but a spin costs too much.
  let best = goal, least = Infinity
  for (const side of [goal, lane, -6, -4, -2, 0, 2, 4, 6]) {
    let cost = Math.abs(side - goal) + Math.abs(side - lane) * 0.55
    for (const { offset, weight } of obstacles) cost += weight * Math.max(0, 1 - Math.abs(side - offset) / 4.5)
    if (cost < least) { least = cost; best = side }
  }
  return best
}

export function pedals(rival: Rival, everyone: readonly cars.Car[], players: readonly number[], road: items.OnRoad, track: map.Track, dt: number): cars.Pedals {
  const { car, racer, luck } = rival, speed = Math.max(0, car.speed)
  if (racer.finished !== null) return { gas: 0, brake: speed > 1 ? 0.022 : 0, steer: help.steerTo(car, map.placeAt(track, racer.along + 8 + speed * 0.4)) }
  rival.lane = math.approach(rival.lane, aim(rival, everyone, road, track), 9 * dt)
  const steer = help.steerTo(car, map.placeAt(track, racer.along + 7 + speed * 0.32, rival.lane))

  // Wait a little for the last player and hurry after the first.
  const wait = math.clamp((racer.along - Math.min(...players)) / 120)
  const hurry = math.clamp((Math.max(...players) - racer.along) / 120)
  const pace = 0.81 + luck * 0.11 + hurry * 0.11 - wait * 0.13
  let wanted = 62 * pace
  for (let meters = 0; meters < 110; meters += 5) {
    const bend = Math.abs(track.bend[(racer.index + Math.round(meters / track.step)) % track.count])
    wanted = Math.min(wanted, Math.sqrt(22 * pace ** 2 / Math.max(bend, 0.0001) + 36 * Math.max(0, meters - 6)))
  }
  return { steer, gas: speed < wanted ? Math.min(1, pace) : 0, brake: math.clamp((speed - wanted - 1) / 10) }
}

// The shared picker normally rolls a fresh number. A toy knows its surprises from the start.
function collect(rival: Rival, road: items.OnRoad, drivers: Driver[], track: map.Track) {
  const { car, racer, pocket, luck } = rival
  const spots = items.spots(track)
  const i = spots.findIndex(({ x, y, z }, i) => !road.taken[i] && Math.abs(y - car.y) < 3 && Math.hypot(x - car.x, z - car.z) < 2.3)
  if (i < 0) return
  road.taken[i] = items.BOX_SECONDS
  const ahead = drivers.filter(other => other.racer.along > racer.along).length
  pocket.holding = items.pick(ahead < drivers.length / 2 ? 1 : -1, math.scatter(luck, ++rival.boxes), BOXES, car.damage > 0.05)
  rival.wait = 1 + 3 * math.scatter(luck, -rival.boxes)
}

/** After items.update. A toy keeps its surprise until it can help. */
export function useItems(rivals: Rival[], road: items.OnRoad, players: readonly Driver[], track: map.Track, dt: number) {
  const drivers = [...players, ...rivals]
  for (const rival of rivals) {
    const { car, racer, pocket } = rival
    if (car.wrecked || racer.finished !== null) continue
    if (!pocket.holding) { collect(rival, road, drivers, track); continue }
    rival.wait = Math.max(0, rival.wait - dt)
    if (rival.wait || car.spinning) continue
    let target: Driver | undefined, ahead = Infinity, behind = Infinity
    for (const other of drivers) {
      if (other.car === car || other.car.wrecked || other.racer.finished !== null) continue
      const gap = map.fromLine(track, other.racer.along - racer.along)
      if (gap > 0 && gap < ahead) { target = other; ahead = gap }
      if (gap <= 0) behind = Math.min(behind, -gap)
    }
    const good = pocket.holding === 'parachute' ? ahead < 60 && !target?.pocket.shield && !target?.pocket.parachute
      : pocket.holding === 'rocket' ? !pocket.rocket && [0, 20, 40].every(m => Math.abs(track.bend[(racer.index + Math.round(m / track.step)) % track.count]) < 0.004)
      : pocket.holding === 'shield' ? !pocket.shield && items.isGoodMoment(pocket, Math.min(ahead, behind), 0)
      : items.isGoodMoment(pocket, -behind, 0)
    if (good) items.use(pocket, road, car, track, target)
  }
}

export function update(rivals: Rival[], wrecks: boolean[], everyone: readonly cars.Car[], track: map.Track, laps: number, seconds: number, dt: number) {
  rivals.forEach((rival, i) => {
    const { car, racer } = rival
    race.follow(racer, track, car, laps, seconds, dt)
    if (car.wrecked || racer.finished !== null) return
    const forward = car.vx * track.dx[racer.index] + car.vz * track.dz[racer.index]
    racer.stuck = forward < 2 ? racer.stuck + dt : 0
    if (!wrecks[i] && racer.stuck < 2.5) return
    let along = racer.along, place = map.placeAt(track, along)
    for (let tries = 0; tries < 20; tries++) {
      if (!everyone.some(other => other !== car && Math.hypot(other.x - place.x, other.z - place.z) < 10)) break
      place = map.placeAt(track, along -= 8)
    }
    damage.renew(car)
    Object.assign(car, place, { y: track.ground?.(place.x, place.z) ?? 0, vy: 0, air: 0, pitch: 0, roll: 0,
      speed: 15, vx: Math.sin(place.heading) * 15, vz: Math.cos(place.heading) * 15, turn: 0 })
    Object.assign(racer, { along, index: map.locate(track, place.x, place.z, -1).index, stuck: 0, wrongWay: 0 })
    rival.lane = 0
  })
}
