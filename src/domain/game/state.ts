import * as conditions from '../conditions/api.ts'
import * as controls from '../controls/api.ts'
import * as cars from '../driving-physics/car/api.ts'
import * as tires from '../driving-physics/car/tires/api.ts'
import type { Driver } from '../driver/driver.ts'
import type { Track } from '../map/api.ts'
import * as items from '../race/items/api.ts'
import * as pitStop from '../race/pit-stop/api.ts'
import * as race from '../race/api.ts'
import type { Championship } from '../race/championship/api.ts'
import * as computerDriver from '../race/computer-driver/api.ts'
import * as games from '../games/api.ts'
import * as traffic from '../race/traffic/api.ts'
import type { Button } from './buttons.ts'

/** autopilot: how much the car helps with steering, from 0 to 1. steering: where the player wants to drive, in games where the car steers itself. duel: how the player overtakes, in games where the car drives itself. */
export type Player = { autopilot: number, driver: Driver, car: cars.Car, racer: race.Racer, pit: pitStop.PitStop, pocket: items.Pocket, steering: games.Steering, duel: games.Duel }

/** A part of a race with its own controls. */
export type Part = 'qualifying' | 'race'

/**
 * Everything that changes while you play. It is plain data without any code in it,
 * so the code can be replaced while the game keeps going from exactly the same moment.
 */
export type State = {
  phase: 'menu' | 'countdown' | 'race' | 'results'
  paused: boolean, totalLaps: number, series: games.SeriesName
  selected: Button | null    // the button in the menu that A presses
  brightness: number         // of the whole picture, from 0 to 1
  wantsFullScreen: boolean   // someone pressed the button, and the screen did not change yet
  countdown: number          // seconds until the start
  briefing: { part: Part, ready: boolean[] } | null   // everybody reads what the buttons do, and the start waits
  knows: Part[]              // what they read already
  seconds: number            // since the start
  leftover: number           // time that did not fill a whole step yet
  watch: boolean             // the computer drives for both players, and everybody watches
  computers: (computerDriver.ComputerDriver | null)[]   // who the computer drives for. Empty seats are for people
  championship: Championship | null   // all races one after another, for points
  items: items.OnRoad        // boxes that are gone, and oil
  traffic: traffic.Rival[]   // cars that the computer drives
  field: games.Competitor[]  // other drivers who race for the places
  rivals: games.Rival[]      // other karts that take boxes too
  qualifying: games.Qualifying | null   // the lap before the race, while it runs
  emergencies: games.Emergencies   // what suddenly happens on the track, only in some races
  players: Player[], conditions: conditions.Conditions, controls: controls.Controls
}

export function createPlayer(track: Track, number: number, driver: Driver, name: games.SeriesName, autopilot = games.SERIES[name].autopilot, slot = number): Player {
  const { place, racer } = race.lineUp(track, slot)
  return { autopilot, driver, racer, car: cars.create(place.x, place.z, place.heading, games.SERIES[name].car), pit: pitStop.create(), pocket: items.createPocket(), steering: games.createSteering(), duel: games.createDuel() }
}

export const createTraffic = (track: Track, name: games.SeriesName) => games.SERIES[name].traffic ? traffic.create(track, games.SERIES[name].car) : []

/** slots: the places on the grid, first of the players and then of the others. Without qualifying the players start in front. */
export const createField = (track: Track, name: games.SeriesName, slots?: number[]) => games.FIELD[name]?.create(track, slots?.slice(2) ?? Array.from({ length: games.FIELD[name].COUNT }, (_, i) => i + 2)) ?? []
/** The toys start in front, so there is always somebody to catch. */
export const createRivals = (track: Track, name: games.SeriesName) => games.RIVALS[name]?.create(track, Array.from({ length: games.RIVALS[name].COUNT }, (_, i) => i)) ?? []
/** Everybody who counts for the places. The players come first. */
export const racers = (state: Pick<State, 'players' | 'field' | 'rivals'>) => [...state.players, ...state.field, ...state.rivals].map(({ racer }) => racer)

/** The first free place on the grid behind the toys. */
export const backRow = (name: games.SeriesName) => games.RIVALS[name]?.COUNT ?? 0

export const create = (track: Track, name: games.SeriesName = 'formula'): State => ({
  phase: 'menu', paused: false, totalLaps: 5, series: name, selected: 'play', brightness: 0.75, wantsFullScreen: false, countdown: 0, briefing: null, knows: [], seconds: 0, leftover: 0, watch: false, computers: [null, null], championship: null,
  items: items.create(), traffic: createTraffic(track, name), field: createField(track, name), rivals: createRivals(track, name), qualifying: null, emergencies: games.createEmergencies(),
  players: [createPlayer(track, 0, 'penguin', name, undefined, backRow(name)), createPlayer(track, 1, 'polar-bear', name, undefined, backRow(name) + 1)],
  conditions: conditions.create(games.SERIES[name].climate), controls: controls.create(),
})

/** Keeps the old state, and adds only what new code expects and the old state does not have yet. */
export function keep<T>(old: unknown, fresh: T): T {
  if (Array.isArray(fresh)) return (Array.isArray(old) ? old.map((value, i) => i in fresh ? keep(value, fresh[i]) : value) : fresh) as T
  if (typeof fresh !== 'object' || fresh === null) return old === undefined ? fresh : old as T
  if (typeof old !== 'object' || old === null) return old === null ? old as T : fresh
  const result = old as Record<string, unknown>
  for (const [name, value] of Object.entries(fresh)) result[name] = keep(result[name], value)
  return old as T
}

/** Replaces things in an old state that the new code no longer has, such as tires that were removed. */
export function repair(state: State) {
  const before = state as State & { map?: string }                            // Once the player chose a map, and now a race
  if (before.map === 'map-2') state.series = 'nascar'
  delete before.map
  state.watch = !!state.watch                                                 // Once this was the list of computer drivers
  if (state.watch) state.computers = state.computers.map(driver => driver ?? computerDriver.create())
  if (!games.SERIES[state.series]) state.series = 'formula'
  const { climate } = games.SERIES[state.series]
  if (climate === 'steady' && state.conditions.weather.climate !== climate) state.conditions = conditions.create(climate)   // The rain of before would stay forever
  state.conditions.weather.climate = climate
  for (const player of state.players) {
    const { car, pit } = player
    player.autopilot = games.limitAutopilot(state.series, player.autopilot)
    car.kind = games.SERIES[state.series].car
    if (!tires.TIRES.includes(car.tire)) car.tire = 'dry'
    if (pit.next !== null && pit.next !== 'service' && !pitStop.CHOICES.includes(pit.next)) pit.next = null
    if (pit.lane && state.phase !== 'race') pit.lane = null
  }
  if (state.emergencies.paceCar) state.emergencies.paceCar.leader ??= 0       // Once it did not remember who is first
  if (!games.SERIES[state.series].traffic) state.traffic = []
  if (!games.FIELD[state.series]) state.field = []
  if (!games.RIVALS[state.series]) state.rivals = []
  if (!games.SERIES[state.series].boxes) { state.items = items.create(); for (const player of state.players) player.pocket = items.createPocket() }   // Once every game had boxes
  for (const rival of [...state.traffic, ...state.field, ...state.rivals]) rival.car = keep(rival.car, cars.create(0, 0, 0, rival.car.kind))
  return state
}
