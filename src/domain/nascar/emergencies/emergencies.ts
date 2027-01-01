import type { Road } from '../../conditions/road/road.ts'
import type { Car, Pedals } from '../../driving-physics/car/api.ts'
import * as crashing from '../../driving-physics/crashing/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import type { Racer } from '../../race/api.ts'
import * as pitStop from '../../race/pit-stop/api.ts'
import * as pace from './pace-car/api.ts'
import * as pileUps from './pile-up/api.ts'

/** Something that suddenly happens on the track. fuel: you spin out on it. water: a whole corner is slippery. accident: two broken cars stand in the way. */
export type Kind = 'fuel' | 'water' | 'accident'
/** along: where it starts, in meters after the start line. left, right: which part of the road it covers, in meters to the right of the middle. */
export type Emergency = { kind: Kind, along: number, length: number, left: number, right: number }
/** wait: seconds until the next one. seconds: how old this one is. stages: how far each player is with it. paceCar: leads everybody after an accident.
 * pileUp: a crash of a whole pack. overtime: how many laps the race is longer, because the pace car came so late. */
export type Emergencies = { wait: number, seconds: number, now: Emergency | null, stages: ('far' | 'warned' | 'passed')[], paceCar: pace.PaceCar | null, pileUp: pileUps.PileUp, overtime: number }

/** So close to the finish, in meters, the pace car stays away. */
const TOO_LATE = 150
/** A race never ends behind the pace car. After the green flag there are always this many whole laps. */
const LAPS_AFTER_GREEN = 2
/** An accident in the last laps means overtime, so there are only few of them. */
const LAST_LAPS = 3.7, LATE_ACCIDENTS = 0.2
const FIRST_SECONDS = 9, PAUSE = [6, 12] as const, LONGEST = 75
/** A new one is at least this many meters in front of every player, so nobody drives into it without a warning. */
const FAR = 350, BEHIND = 90, WARN = 290
/** Slower than this, in meters per second, nobody spins on fuel. */
const SLOW = 15
/** How wet the road is under a burst pipe, also for somebody who is careful. */
const WET = 75, WET_CAREFUL = 20
/** The packs close up behind the pace car too, so they drive at their usual speed until they are there. */
const BEHIND_PACE_CAR = 1.1
/** Slower than this, in meters per second, a car has a problem, and everybody may drive around it. */
const CRAWLS = 8
/** Players this close, in meters, are next to each other. Only from twice as far on, somebody else can lead. */
const LEVEL = 12
const CORNER = 0.004, CARS_AWAY = 45, SEES = 180, ROOM = 2.6

export const create = (): Emergencies => ({ wait: FIRST_SECONDS, seconds: 0, now: null, stages: ['far', 'far'], paceCar: null, pileUp: pileUps.create(), overtime: 0 })

/** Meters until it starts. Negative on it, and shortly behind it. */
export function ahead({ along, length }: Emergency, from: number, track: map.Track) {
  const meters = ((along - from) % track.length + track.length) % track.length
  return meters > track.length - length - BEHIND ? meters - track.length : meters
}
const isOn = (emergency: Emergency, along: number, track: map.Track) => { const meters = ahead(emergency, along, track); return meters < 0 && meters > -emergency.length }

/** What a player should know right now, for the screen. Or null when there is nothing. left, right: the part of the road that is not free. */
export function sign({ now, stages, paceCar, pileUp, overtime }: Emergencies, player: number, along: number, track: map.Track) {
  if (paceCar) return paceCar.green !== null
    ? { kind: 'green', title: 'Green flag!', advice: overtime ? 'Overtime! Go, go, go!' : 'Go, go, go!', meters: null, left: 0, right: 0 }
    : { kind: 'pace', title: 'Pace car', advice: 'Slow down, no passing', meters: paceCar.along - along, left: 0, right: 0 }
  const crash = pileUps.metersTo(pileUp, along, track)
  if (crash !== null) return { kind: 'pile-up', title: 'Big pile-up!', advice: 'Find a way through', meters: crash, left: 0, right: 0 }
  if (!now || stages[player] !== 'warned') return pileUp.nerves[player] < pileUps.NERVOUS ? null
    : { kind: 'nervous', title: 'The pack gets nervous', advice: 'Get out of the middle!', meters: null, left: 0, right: 0 }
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

const isDriving = ({ car, racer, pit }: Entry) => car.wrecked === 0 && car.spinning === 0 && car.speed > CRAWLS && !pit?.lane && racer.finished === null

/** Behind the pace car, nobody may drive as fast as they want, or pass another car. others: everybody this car must stay behind, and the players come first. */
export function obey({ paceCar }: Emergencies, pedals: Pedals, { car, racer, pit }: Entry, others: Entry[], track: map.Track): Pedals {
  if (!paceCar || paceCar.green !== null || racer.finished !== null) return pedals
  // Who is in front on the road counts, also when that car is a lap behind
  const meters = (along: number) => (((along - racer.along) % track.length) + track.length) % track.length
  const offset = (entry: Entry) => map.locate(track, entry.car.x, entry.car.z, entry.racer.index).offset
  const leader = others[paceCar.leader], first = leader.car === car, isLevel = (other: Entry) => !!pit && !!other.pit && Math.abs(other.racer.along - racer.along) < LEVEL
  const driving = others.filter(other => other.car !== car && isDriving(other) && !(first && isLevel(other)))
  return pace.obey(pedals, car.speed, offset({ car, racer }), first, [{ meters: meters(paceCar.along), speed: paceCar.speed, offset: 0, kind: 'pace' },
    ...driving.map(other => ({ meters: isLevel(other) ? other.racer.along - racer.along : meters(other.racer.along), speed: other.car.speed, offset: offset(other), kind: pit && other.pit ? 'player' as const : 'pack' as const }))])
}

/** What the players can choose right now. Behind the pace car, it is the side for the restart. */
export const choices = ({ paceCar }: Emergencies, usual: readonly pitStop.Choice[]): readonly pitStop.Choice[] => paceCar ? ['inside', 'outside'] : usual
/** The side that a player chose for the restart, in meters to the right of the middle. Null when everybody drives where they want. */
export const side = ({ paceCar }: Emergencies, { plan }: pitStop.PitStop) => paceCar?.green === null && (plan === 'inside' || plan === 'outside') ? pace.SIDES[plan] : null

// Next to the pits, a player who wants to go in or out has enough to do.
const atPits = ({ along, length }: Emergency, track: map.Track) => { const { pitLane } = track, meters = map.fromLine(track, along); return !!pitLane && meters + length > pitLane.entry[0] - 60 && meters < pitLane.to + 20 }

// Somewhere far in front of all players. Nobody may drive there right now.
function find(players: Entry[], rivals: Entry[], track: map.Track, metersLeft: number, random: () => number): Emergency | null {
  const accidents = metersLeft > LAST_LAPS * track.lap || random() < LATE_ACCIDENTS
  for (let tries = 0; tries < 40; tries++) {
    const kind = (['fuel', 'water', 'accident'] as const)[Math.floor(random() * 3)], found = make(kind, random() * track.length, Math.floor(random() * 3) - 1, track)
    if (kind === 'accident' && !accidents) continue
    if (kind === 'water' && Math.abs(track.bend[Math.floor((found.along + 60) / track.step) % track.count]) < CORNER) continue
    if (players.some(({ racer }) => ahead(found, racer.along, track) < FAR) || atPits(found, track)) continue
    if (rivals.every(({ racer }) => { const meters = ahead(found, racer.along, track); return meters > CARS_AWAY || meters < -found.length - 10 })) return found
  }
  return null
}

// The pace car comes, and everybody has time to choose a side for the restart. Only once so late that the race gets longer.
function bringPaceCar(state: Emergencies, players: (Entry & { pit: pitStop.PitStop })[], metersLeft: number) {
  if (metersLeft < TOO_LATE || state.overtime || players.some(({ racer }) => racer.finished !== null)) return
  state.now = null
  state.paceCar = pace.create(players.map(({ racer }) => racer.along))
  for (const { pit } of players) { pitStop.forget(pit); if (!pit.lane) pitStop.open(pit) }
}

/** One step: new emergencies come, players get a warning and can decide, and cars slip or crash. metersLeft: until the first player finishes. laps: of the race without overtime. */
export function update(state: Emergencies, players: (Entry & { pit: pitStop.PitStop })[], rivals: Entry[], track: map.Track, metersLeft: number, laps: number, dt: number, random = Math.random) {
  if (state.paceCar) {
    const racing = players.filter(({ racer }) => racer.finished === null)
    const leader = players[state.paceCar.leader], far = (player: Entry) => player.racer.along - leader.racer.along
    const next = players.findIndex(player => player !== leader && isDriving(player) && (!isDriving(leader) ? far(player) > -LEVEL : far(player) > 2 * LEVEL))
    if (next >= 0) state.paceCar.leader = next
    if (state.paceCar.green === null) state.overtime = Math.max(state.overtime, Math.max(...players.map(({ racer }) => racer.laps.length)) + 1 + LAPS_AFTER_GREEN - laps)
    const led = state.paceCar.green === null, over = pace.update(state.paceCar, racing.map(({ car, racer, pit }) => ({ along: racer.along, offset: map.locate(track, car.x, car.z, racer.index).offset, choosing: pit.choosing > 0 })), dt)
    // At the green flag, the side where you really are counts
    if (led && state.paceCar.green !== null) for (const { car, racer, pit } of racing) if (pit.plan) pit.plan = map.locate(track, car.x, car.z, racer.index).offset > 0 ? 'outside' : 'inside'
    if (racing.length === players.length && !over) return
    for (const { pit } of players) pitStop.forget(pit)
    state.paceCar = null
    return
  }
  if (!state.now) {
    // One thing at a time: no pile-up while there is another emergency
    const big = pileUps.update(state.pileUp, players.map(player => player.racer.finished === null && !player.pit.lane && player.car.wrecked === 0 ? player : null), rivals, track, dt, random)
    if (big) bringPaceCar(state, players, metersLeft)
    if (state.paceCar || state.pileUp.seconds !== null) return
    state.wait -= dt
    if (state.wait > 0) return
    state.now = metersLeft > FAR + 200 ? find(players, rivals, track, metersLeft, random) : null
    state.seconds = 0; state.stages = players.map(() => 'far')
    if (!state.now) state.wait = 1
    return
  }
  const { now } = state
  state.seconds += dt
  pileUps.calm(state.pileUp, dt)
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
  state.now = null
  if (now.kind === 'accident') bringPaceCar(state, players, metersLeft)
  state.wait = math.between(PAUSE[0], PAUSE[1], random)
}

// Each broken car is as solid as two round rocks.
const solid = (emergency: Emergency, track: map.Track): map.Rock[] => wrecks(emergency, track).flatMap(({ x, z, heading }) => [-1.2, 1.2].map(part =>
  ({ x: x + Math.sin(heading) * part, y: 0, z: z + Math.cos(heading) * part, radius: 1.5, along: 0, offset: 0, shortcut: null })))
