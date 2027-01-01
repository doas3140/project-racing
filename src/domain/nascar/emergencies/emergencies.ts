import type { Road } from '../../conditions/road/road.ts'
import type { Car, Pedals } from '../../driving-physics/car/api.ts'
import * as crashing from '../../driving-physics/crashing/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import type { Racer } from '../../race/api.ts'
import * as pitStop from '../../race/pit-stop/api.ts'
import * as pace from './pace-car/api.ts'

/** Something that suddenly happens on the track. fuel: you spin out on it. water: a whole corner is slippery. accident: two broken cars stand in the way. */
export type Kind = 'fuel' | 'water' | 'accident'
/** along: where it starts, in meters after the start line. left, right: which part of the road it covers, in meters to the right of the middle. */
export type Emergency = { kind: Kind, along: number, length: number, left: number, right: number }
/** wait: seconds until the next one. seconds: how old this one is. stages: how far each player is with it. paceCar: leads everybody after an accident. */
export type Emergencies = { wait: number, seconds: number, now: Emergency | null, stages: ('far' | 'warned' | 'passed')[], paceCar: pace.PaceCar | null }

/** So close to the finish, the pace car stays away. */
const PACE_CAR_METERS = 1300
const FIRST_SECONDS = 9, PAUSE = [6, 12] as const, LONGEST = 75
/** A new one is at least this many meters in front of every player, so nobody drives into it without a warning. */
const FAR = 350, BEHIND = 90, WARN = 290
/** Slower than this, in meters per second, nobody spins on fuel. */
const SLOW = 15
/** How wet the road is under a burst pipe, also for somebody who is careful. */
const WET = 75, WET_CAREFUL = 20
/** How much of their speed the packs keep while the pace car leads. */
const BEHIND_PACE_CAR = 0.68
/** Slower than this, in meters per second, a car has a problem, and everybody may drive around it. */
const CRAWLS = 8
const CORNER = 0.004, CARS_AWAY = 45, SEES = 180, ROOM = 2.6

export const create = (): Emergencies => ({ wait: FIRST_SECONDS, seconds: 0, now: null, stages: ['far', 'far'], paceCar: null })

/** Meters until it starts. Negative on it, and shortly behind it. */
export function ahead({ along, length }: Emergency, from: number, track: map.Track) {
  const meters = ((along - from) % track.length + track.length) % track.length
  return meters > track.length - length - BEHIND ? meters - track.length : meters
}
const isOn = (emergency: Emergency, along: number, track: map.Track) => { const meters = ahead(emergency, along, track); return meters < 0 && meters > -emergency.length }

/** What a player should know right now, for the screen. Or null when there is nothing. left, right: the part of the road that is not free. */
export function sign({ now, stages, paceCar }: Emergencies, player: number, along: number, track: map.Track) {
  if (paceCar) return paceCar.green !== null
    ? { kind: 'green', title: 'Green flag!', advice: 'Go, go, go!', meters: null, left: 0, right: 0 }
    : { kind: 'pace', title: 'Pace car', advice: 'Slow down, no passing', meters: paceCar.along - along, left: 0, right: 0 }
  if (!now || stages[player] !== 'warned') return null
  return { kind: now.kind, ...describe(now), meters: ahead(now, along, track), left: now.left, right: now.right }
}
function describe({ kind, left, right }: Emergency) {
  if (kind === 'water') return { title: 'Burst water pipe', advice: 'Slippery corner, brake!' }
  return { title: kind === 'fuel' ? 'Fuel on the road' : 'Crash ahead', advice: left + right > 2 ? 'Keep left' : left + right < -2 ? 'Keep right' : 'Stay at the edge' }
}

/** Makes one that fits on this track. side: -1 left, 0 in the middle, 1 right. */
export function make(kind: Kind, along: number, side: number, { halfWidth }: map.Track): Emergency {
  if (kind === 'water') return { kind, along, length: 120, left: -halfWidth, right: halfWidth }
  if (kind === 'accident') return { kind, along, length: 14, left: side * 5 - 5, right: side * 5 + 5 }
  return { kind, along, length: 50, left: side > 0 ? -1 : side < 0 ? -halfWidth : -6, right: side > 0 ? halfWidth : side < 0 ? 1 : 6 }
}

/** The two broken cars of an accident. */
export const wrecks = ({ along, left, right }: Emergency, track: map.Track) => [[4, -2.6, 0.9], [10, 2.5, -2]].map(([further, side, turn]) => {
  const place = map.placeAt(track, along + further, (left + right) / 2 + side)
  return { ...place, heading: place.heading + turn }
})

/** What a computer driver should drive around. from: where it is, and the meters along the road count on from there. */
export function obstacles(emergency: Emergency, from: number, track: map.Track): map.Rock[] {
  const { kind, along, length, left, right } = emergency, start = from + ahead(emergency, from, track)
  if (kind === 'water') return []
  const list: map.Rock[] = []
  for (let meters = 2; meters < length; meters += 12) for (let offset = left + 1.5; offset <= right - 1; offset += 3.5)
    list.push({ ...map.placeAt(track, along + meters, offset), y: 0, radius: 1.7, along: start + meters, offset, shortcut: null })
  return list
}

/** How the packs get past it: which lane, and how much of their usual speed. */
export function route({ now: emergency, paceCar }: Emergencies, from: number, lane: number, track: map.Track) {
  if (paceCar && paceCar.green === null) return { lane, pace: BEHIND_PACE_CAR }
  if (!emergency) return { lane, pace: 1 }
  const { kind, length, left, right } = emergency, meters = ahead(emergency, from, track)
  if (meters > SEES || meters < -length - 6) return { lane, pace: 1 }
  if (kind === 'water') return { lane, pace: meters < 120 ? 0.6 : 1 }
  if (lane < left - ROOM || lane > right + ROOM) return { lane, pace: 1 }
  // They squeeze through the wider side, and keep their places next to each other
  const edge = track.halfWidth - 1.8, goRight = edge - right > left + edge
  return { lane: goRight ? math.mix(right + ROOM, edge, math.clamp((lane + 4) / 6)) : math.mix(-edge, left - ROOM, math.clamp((lane + 4) / 6)), pace: 0.85 }
}

/** How wet the road is for this car, from 0 to 100. */
export const wetness = (emergency: Emergency, along: number, careful: boolean, track: map.Track) =>
  emergency.kind === 'water' && isOn(emergency, along, track) ? careful ? WET_CAREFUL : WET : 0
/** The road as a computer driver sees it: it slows down before the water. */
export const roadAhead = (emergency: Emergency, along: number, careful: boolean, road: Road, track: map.Track): Road =>
  emergency.kind === 'water' && ahead(emergency, along, track) < SEES ? { ...road, wetness: Math.max(road.wetness, careful ? WET_CAREFUL : WET) } : road

type Entry = { car: Car, racer: Racer, pit?: pitStop.PitStop }

/** Behind the pace car, nobody may drive as fast as they want, or pass another car. others: everybody this car must stay behind. */
export function obey({ paceCar }: Emergencies, pedals: Pedals, { car, racer }: Entry, others: Entry[], track: map.Track): Pedals {
  if (!paceCar || paceCar.green !== null || racer.finished !== null) return pedals
  // Who is in front on the road counts, also when that car is a lap behind
  const meters = (along: number) => (((along - racer.along) % track.length) + track.length) % track.length
  const driving = others.filter(other => other.car !== car && other.car.wrecked === 0 && other.car.spinning === 0 && other.car.speed > CRAWLS && !other.pit?.lane && other.racer.finished === null)
  return pace.obey(pedals, car.speed, [{ meters: meters(paceCar.along), speed: paceCar.speed, paceCar: true }, ...driving.map(other => ({ meters: meters(other.racer.along), speed: other.car.speed }))])
}

// Next to the pits, a player who wants to go in or out has enough to do.
const atPits = ({ along, length }: Emergency, track: map.Track) => { const { pitLane } = track, meters = map.fromLine(track, along); return !!pitLane && meters + length > pitLane.entry[0] - 60 && meters < pitLane.to + 20 }

// Somewhere far in front of all players. Nobody may drive there right now.
function find(players: Entry[], rivals: Entry[], track: map.Track, random: () => number): Emergency | null {
  for (let tries = 0; tries < 40; tries++) {
    const kind = (['fuel', 'water', 'accident'] as const)[Math.floor(random() * 3)], found = make(kind, random() * track.length, Math.floor(random() * 3) - 1, track)
    if (kind === 'water' && Math.abs(track.bend[Math.floor((found.along + 60) / track.step) % track.count]) < CORNER) continue
    if (players.some(({ racer }) => ahead(found, racer.along, track) < FAR) || atPits(found, track)) continue
    if (rivals.every(({ racer }) => { const meters = ahead(found, racer.along, track); return meters > CARS_AWAY || meters < -found.length - 10 })) return found
  }
  return null
}

/** One step: new emergencies come, players get a warning and can decide, and cars slip or crash. metersLeft: until the first player finishes. */
export function update(state: Emergencies, players: (Entry & { pit: pitStop.PitStop })[], rivals: Entry[], track: map.Track, metersLeft: number, dt: number, random = Math.random) {
  if (state.paceCar) {
    const racing = players.filter(({ racer }) => racer.finished === null)
    for (const { car, pit } of racing) if (pit.plan === 'careful') car.safe = Math.max(car.safe, 0.1)
    if (racing.length === players.length && !pace.update(state.paceCar, racing.map(({ racer }) => racer.along), dt)) return
    for (const { pit } of players) pitStop.forget(pit)
    state.paceCar = null
    return
  }
  if (!state.now) {
    state.wait -= dt
    if (state.wait > 0) return
    state.now = metersLeft > FAR + 200 ? find(players, rivals, track, random) : null
    state.seconds = 0; state.stages = players.map(() => 'far')
    if (!state.now) state.wait = 1
    return
  }
  const { now } = state
  state.seconds += dt
  players.forEach(({ racer, pit }, i) => {
    const meters = ahead(now, racer.along, track)
    if (state.stages[i] === 'far' && meters < WARN) { state.stages[i] = 'warned'; if (racer.finished === null && !pit.lane) pitStop.open(pit) }
    else if (state.stages[i] === 'warned' && (meters < -now.length - 8 || meters > WARN + 100)) { state.stages[i] = 'passed'; pitStop.forget(pit) }
  })
  for (const { car, racer, pit } of [...players, ...rivals] as Entry[]) {
    const meters = ahead(now, racer.along, track)
    if (car.wrecked > 0 || racer.finished !== null || pit?.lane || meters > 60) continue
    const careful = players.some(player => player.car === car && player.pit.plan === 'careful')
    if (careful) car.safe = Math.max(car.safe, 0.1)                          // It cannot spin out or break
    if (now.kind === 'accident') crashing.hitRocks(car, solid(now, track))
    if (now.kind !== 'fuel' || meters > 0 || meters < -now.length || Math.abs(car.speed) < SLOW) continue
    const { offset } = map.locate(track, car.x, car.z, racer.index)
    if (offset > now.left && offset < now.right) crashing.slip(car)
  }
  if (state.seconds < LONGEST && players.some(({ racer }, i) => racer.finished === null && state.stages[i] !== 'passed')) return
  for (const { pit } of players) pitStop.forget(pit)
  // After an accident the pace car comes, and everybody has time to decide again
  if (now.kind === 'accident' && metersLeft > PACE_CAR_METERS) {
    state.paceCar = pace.create(Math.max(...players.map(({ racer }) => racer.along)))
    for (const { pit } of players) if (!pit.lane) pitStop.open(pit)
  }
  state.now = null
  state.wait = math.between(PAUSE[0], PAUSE[1], random)
}

// Each broken car is as solid as two round rocks.
const solid = (emergency: Emergency, track: map.Track): map.Rock[] => wrecks(emergency, track).flatMap(({ x, z, heading }) => [-1.2, 1.2].map(part =>
  ({ x: x + Math.sin(heading) * part, y: 0, z: z + Math.cos(heading) * part, radius: 1.5, along: 0, offset: 0, shortcut: null })))
