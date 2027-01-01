import type { Car } from '../../driving-physics/car/api.ts'
import * as crashing from '../../driving-physics/crashing/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'

export type Item = 'oil' | 'shield' | 'rocket'
/** What a player has. rocket and shield: seconds that they still work. */
export type Pocket = { holding: Item | null, rocket: number, shield: number }
export type Oil = { x: number, y: number, z: number, left: number }
/** What lies on the road. taken: seconds until each box is back. */
export type OnRoad = { taken: number[], oils: Oil[] }
export const createPocket = (): Pocket => ({ holding: null, rocket: 0, shield: 0 })
export const create = (): OnRoad => ({ taken: [], oils: [] })

const EVERY = 480, FIRST = 170, LANES = [-0.72, -0.24, 0.24, 0.72], REACH = 2.3
export const BOX_SECONDS = 5, OIL_SECONDS = 25, ROCKET_SECONDS = 2.4, SHIELD_SECONDS = 9
const OIL_SIZE = 2.7, OIL_BEHIND = 5.5, ROCKET_POWER = 2.3
/** How likely each item is for the player in front, and for the one behind. So the one behind can catch up. */
const CHANCES: Record<'ahead' | 'behind', Record<Item, number>> = { ahead: { oil: 0.5, shield: 0.38, rocket: 0.12 }, behind: { oil: 0.18, shield: 0.22, rocket: 0.6 } }

export type Spot = { x: number, y: number, z: number, along: number, offset: number }
const ready = new WeakMap<map.Track, Spot[]>()
/** Where the boxes are: rows of four across the road. */
export function spots(track: map.Track) {
  const known = ready.get(track)
  if (known) return known
  const length = track.finish ?? track.length, rows = Math.floor((length - FIRST - 120) / EVERY) + 1
  const list = Array.from({ length: rows }, (_, row) => LANES.map(lane => {
    const along = FIRST + row * EVERY, offset = lane * (track.halfWidth - 1), { x, z } = map.placeAt(track, along, offset)
    return { x, y: track.ground?.(x, z) ?? 0, z, along, offset }
  })).flat()
  ready.set(track, list)
  return list
}

/** lead: meters in front of the other player, negative when behind. */
export function pick(lead: number, random = Math.random()): Item {
  const chances = CHANCES[lead > 0 ? 'ahead' : 'behind']
  return random < chances.oil ? 'oil' : random < chances.oil + chances.shield ? 'shield' : 'rocket'
}

/** One step: boxes come back, players take them, and cars slip on oil. cars: everybody who can slip. */
export function update(road: OnRoad, players: { car: Car, pocket: Pocket, lead: number, plays: boolean }[], cars: readonly Car[], track: map.Track, dt: number) {
  spots(track).forEach((spot, i) => {
    if ((road.taken[i] ?? 0) > 0) { road.taken[i] = Math.max(0, road.taken[i] - dt); return }
    const player = players.find(({ car, plays }) => plays && !car.wrecked && Math.abs(car.x - spot.x) < REACH && Math.hypot(car.x - spot.x, car.z - spot.z) < REACH && Math.abs(car.y - spot.y) < 3)
    if (!player) return
    road.taken[i] = BOX_SECONDS
    player.pocket.holding ??= pick(player.lead)
  })
  for (const { pocket } of players) { pocket.rocket = Math.max(0, pocket.rocket - dt); pocket.shield = Math.max(0, pocket.shield - dt) }
  for (const oil of road.oils) {
    oil.left -= dt
    for (const car of cars) if (!car.wrecked && Math.hypot(car.x - oil.x, car.z - oil.z) < OIL_SIZE && Math.abs(car.y - oil.y) < 1 && car.speed > 6 && crashing.slip(car)) oil.left = Math.min(oil.left, 0.4)
  }
  road.oils = road.oils.filter(({ left }) => left > 0)
}

/** Uses what a player has. */
export function use(pocket: Pocket, road: OnRoad, car: Car, track: map.Track) {
  if (!pocket.holding || car.wrecked > 0) return
  if (pocket.holding === 'rocket') pocket.rocket = ROCKET_SECONDS
  else if (pocket.holding === 'shield') { pocket.shield = SHIELD_SECONDS; car.safe = Math.max(car.safe, SHIELD_SECONDS) }
  else {
    const x = car.x - Math.sin(car.heading) * OIL_BEHIND, z = car.z - Math.cos(car.heading) * OIL_BEHIND
    road.oils.push({ x, z, y: track.ground?.(x, z) ?? 0, left: OIL_SECONDS })
  }
  pocket.holding = null
}

/** How strong the rocket makes the engine. */
export const power = ({ rocket }: Pocket) => rocket > 0 ? ROCKET_POWER : 1

/** When a computer would use its item. behind: meters to the other player, negative when it is in front. bend: of the road ahead. */
export const isGoodMoment = ({ holding }: Pocket, behind: number, bend: number) =>
  holding === 'rocket' ? bend < 0.004 : holding === 'oil' ? behind < -6 && behind > -45 : holding === 'shield' && Math.abs(behind) < 30

/** Where the next box is that somebody can still reach, in meters to the right of the middle. from: where the car is now. */
export function nextBox(road: OnRoad, track: map.Track, along: number, from: number) {
  const here = math.clamp(along % track.length, 0, track.length)
  return spots(track).reduce<number | null>((best, spot, i) => spot.along < here + 5 || spot.along > here + 90 || (road.taken[i] ?? 0) > 0 || (best !== null && Math.abs(best - from) < Math.abs(spot.offset - from)) ? best : spot.offset, null)
}
