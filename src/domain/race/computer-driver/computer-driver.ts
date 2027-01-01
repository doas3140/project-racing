import type { Road } from '../../conditions/road/road.ts'
import type { Car, Pedals } from '../../driving-physics/car/api.ts'
import type { CarKind } from '../../driving-physics/car/kinds/api.ts'
import * as tires from '../../driving-physics/car/tires/api.ts'
import * as help from '../../driving-physics/driving-help/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import type { Racer } from '../api.ts'
import * as pitStop from '../pit-stop/api.ts'

/** A computer that drives for a player. luck: different in every race, so nobody knows who wins. lane: where it drives now, in meters to the right of the middle. */
export type ComputerDriver = { luck: number, lane: number }
export const create = (luck = Math.random()): ComputerDriver => ({ luck, lane: 0 })

type Player = { car: Car, racer: Racer, pit: pitStop.PitStop }

/** How hard it dares to drive through a corner with perfect grip, and how hard it plans to brake, in meters per second every second. */
const CORNER: Record<CarKind, number> = { formula: 26, 'stock-car': 24, truck: 13, kart: 22 }, BRAKE: Record<CarKind, number> = { formula: 22, 'stock-car': 16, truck: 10, kart: 20 }
const LOOK_AHEAD = 220, SEES_CARS = 75, CAR_WIDTH = 4.2, CHANGE_LANE = 10
/** It goes to the crew when its tires miss this much grip, and wants a repair from this damage on. */
const BAD_TIRES = 0.12, BAD_DAMAGE = 0.3, BAD_FOG = 45, THINK_SECONDS = 1.5, DARING = 0.6, SEES_ROCKS = 130, CAREFUL = 50
/** Slower than this, in meters per second, a car is broken. */
const BROKEN = 8

/** How brave it is right now. It has better and worse moments, and tries harder when it is behind. */
const courage = ({ luck }: ComputerDriver, seconds: number, behind: number) =>
  0.95 + 0.05 * Math.sin(seconds / 9 + luck * 40) + 0.04 * (luck - 0.5) + 0.06 * math.clamp(behind / 120, -1, 1)

const bestTire = (road: Road) => tires.TIRES.reduce((a, b) => tires.grip(b, road.wetness, road.temperature, road.snow) > tires.grip(a, road.wetness, road.temperature, road.snow) ? b : a)
const missing = (car: Car, road: Road) => tires.missing(car.tire, road.wetness, road.temperature, road.snow)

/** One step of driving. others: every other car. behind: meters to the other player, negative when it is in front. box: where a box is that it would like, or null. wantsStop: it has another reason to go to the crew. side: where it must drive before a restart, in meters to the right of the middle, or null. */
export function drive(driver: ComputerDriver, { car, racer, pit }: Player, others: readonly Car[], behind: number, box: number | null, track: map.Track, road: Road, seconds: number, dt: number, wantsStop = false, side: number | null = null): Pedals {
  const brave = courage(driver, seconds, behind), speed = Math.max(0, car.speed)
  const grip = tires.worn(car.wear) * tires.grip(car.tire, road.wetness, road.temperature, road.snow)
  // The fastest speed that is still slow enough for every corner ahead
  let wanted = Infinity
  const perMeter = track.count / track.length
  for (let meters = 0; meters < LOOK_AHEAD; meters += 6) {
    const bend = Math.abs(track.bend[(racer.index + Math.round(meters * perMeter)) % track.count])
    wanted = Math.min(wanted, Math.sqrt(CORNER[car.kind] * grip * brave ** 2 / Math.max(bend, 1e-4) + 2 * BRAKE[car.kind] * grip * Math.max(0, meters - 6)))
  }
  // Each one likes only some of the shortcuts
  const k = (track.shortcuts ?? []).findIndex(({ from, to }, i) => racer.along > from - 8 && racer.along < to - 25 && math.scatter(Math.floor(driver.luck * 1000), i) < DARING)
  if (k >= 0) {
    const way = track.shortcuts![k], at = map.onShortcut(way, car), ahead = (track.rocks ?? []).flatMap(rock => rock.shortcut === k && rock.along > at.along - 3 && rock.along < at.along + SEES_ROCKS ? [{ offset: rock.offset, meters: rock.along - at.along }] : [])
    driver.lane = math.approach(driver.lane, freeLane(driver.lane, 0, way.halfWidth - 2, ahead), CHANGE_LANE * dt)
    return { gas: speed < CAREFUL ? 1 : 0, brake: 0, steer: help.steerTo(car, map.placeOnShortcut(way, at.along + 8 + speed * 0.3, driver.lane)) }
  }
  // It goes to the right side early, so it does not miss the pits
  const goal = wantsPit({ car, racer, pit }, track, road, wantsStop) ? track.halfWidth + 2.5 : freeLane(driver.lane, wantsStop && pit.near ? track.halfWidth - 2.5 : side ?? box ?? (driver.luck - 0.5) * 3, track.halfWidth - 2.5,
    // In a row, only broken cars are in the way
    inTheWay(car, racer, side === null ? others : others.filter(({ speed }) => speed < BROKEN), track), side === null ? 0.02 : 1)
  driver.lane = math.approach(driver.lane, goal, CHANGE_LANE * dt)
  const steer = help.steerTo(car, map.placeAt(track, racer.along + 7 + speed * 0.32, driver.lane))
  return { gas: speed < wanted ? 1 : 0, brake: speed > wanted + 1.5 ? math.clamp((speed - wanted) / 12, 0.1, 1) : 0, steer }
}

// Through the crew's lane, if there is one and the tires are wrong. It comes near on the right side.
function wantsPit({ car, racer, pit }: Player, track: map.Track, road: Road, wantsStop: boolean) {
  return !!track.pitLane && pit.near && (wantsStop || missing(car, road) > BAD_TIRES) && map.fromLine(track, racer.along) > track.pitLane.entry[0] - 45
}

type Obstacle = { offset: number, meters: number }

// Slower cars and rocks that are ahead on the road.
function inTheWay(car: Car, racer: Racer, others: readonly Car[], track: map.Track): Obstacle[] {
  const seen = others.flatMap(other => {
    if (other.wrecked > 0 || other.speed > car.speed + 2 || Math.hypot(other.x - car.x, other.z - car.z) > SEES_CARS) return []
    const place = map.locate(track, other.x, other.z, racer.index + Math.round(SEES_CARS / 2)), meters = math.wrapAngle((place.along - racer.along) / track.length * Math.PI * 2) / (Math.PI * 2) * track.length
    return meters < -5 ? [] : [{ offset: place.offset, meters }]
  })
  for (const rock of track.rocks ?? []) if (rock.shortcut === null && rock.along > racer.along - 4 && rock.along < racer.along + SEES_ROCKS) seen.push({ offset: rock.offset, meters: rock.along - racer.along })
  return seen
}

// The place on the road where it can pass everything. now: where it drives, home: where it likes to be, most: how far it may go to each side. likesHome: how much it wants to be there.
function freeLane(now: number, home: number, most: number, ahead: Obstacle[], likesHome = 0.02) {
  let best = home, least = Infinity
  for (const lane of [home, math.clamp(now, -most, most), -most, -most * 0.7, -most * 0.35, 0, most * 0.35, most * 0.7, most]) {
    const cost = Math.abs(lane - now) * 0.05 + Math.abs(lane - home) * likesHome
      + ahead.reduce((sum, { offset, meters }) => sum + Math.max(0, 1 - Math.abs(offset - lane) / CAR_WIDTH) * (1.4 - Math.max(0, meters) / SEES_ROCKS) * 4, 0)
    if (cost < least) { least = cost; best = lane }
  }
  return best
}

/** What it chooses at a stop, or null while it still thinks. other: what the other player chose. */
export function choose({ luck }: ComputerDriver, { car, pit }: Player, choices: readonly pitStop.Choice[], road: Road, fog: number, other: pitStop.Plan | null = null): pitStop.Choice | null {
  if (pit.choosing <= 0 || pit.choosing > pitStop.CHOOSE_SECONDS - THINK_SECONDS) return null
  if (choices.includes('repair') && car.damage > BAD_DAMAGE) return 'repair'
  // At a restart it likes to start next to the other one
  if (choices.includes('inside')) return other === 'inside' ? 'outside' : other === 'outside' ? 'inside' : luck > 0.5 ? 'inside' : 'outside'
  if (choices.includes('careful')) return luck > 0.5 ? 'push' : 'careful'
  if (choices.includes('dry') && missing(car, road) > 0.04) return bestTire(road)
  if (!car.fogLights && fog > BAD_FOG) return 'lights'
  return car.tire                                                              // Keeping what it has costs nothing
}
