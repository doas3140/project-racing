import type { Climate } from '../conditions/weather/weather.ts'
import * as dakar from '../dakar/api.ts'
import type { CarKind } from '../driving-physics/car/kinds/api.ts'
import * as formula from '../formula/api.ts'
import type { CreateLand, Track } from '../map/api.ts'
import * as math from '../math/api.ts'
import * as nascar from '../nascar/api.ts'
import type { Boxes } from '../race/items/api.ts'
import type { Choice } from '../race/pit-stop/api.ts'
import * as toys from '../toys/api.ts'

export type MapName = 'circuit' | 'oval' | 'desert' | 'playroom'
/** autopilot: how much it helps at the start, from 0 to 1. choices: what you can choose after every lap, or before an emergency.
 * parts: a race from A to B is driven once, and has this many parts instead of laps.
 * lapsTimes: short laps, so there are this many times more of them than the menu says for other races.
 * traffic: computer cars drive on the track too. boxes: what is in the surprise boxes. Without it there are none. navigation: you can get lost, so there is a compass and a map. */
export type Series = { title: string, map: MapName, car: CarKind, autopilot: number, climate: Climate, choices: readonly Choice[], parts?: number, lapsTimes?: number, traffic?: boolean, boxes?: Boxes, navigation?: boolean }
export type SeriesName = 'formula' | 'nascar' | 'dakar' | 'toys'

/** The four games. This directory is the only place that knows all of them. */
export const SERIES: Record<SeriesName, Series> = { formula: formula.RULES, nascar: nascar.RULES, dakar: dakar.RULES, toys: toys.RULES }
export const NAMES = Object.keys(SERIES) as SeriesName[]
/** The races of a championship. The toys are only for fun. */
export const CHAMPIONSHIP: readonly SeriesName[] = ['formula', 'nascar', 'dakar']
/** Every kind of car: how it drives, how big it is, where the driver sits, and its parts. */
export const KINDS = { formula: formula.car, 'stock-car': nascar.car, truck: dakar.car, kart: toys.car }
/** Every track, with the land around it. */
export const MAPS: Record<MapName, { create: () => Track, createLand: CreateLand }> = { circuit: formula.map, oval: nascar.map, desert: dakar.map, playroom: toys.map }
export const RACE_MODELS: Partial<Record<SeriesName, typeof nascar.createModels>> = { nascar: nascar.createModels }

export type Emergencies = nascar.emergencies.Emergencies
/** Games where things suddenly happen on the track. There, you choose what to do when one comes, and not after every lap. */
export const EMERGENCIES: Partial<Record<SeriesName, typeof nascar.emergencies>> = { nascar: nascar.emergencies }
/** Games where the tires wear out. There the crew always does the same: new tires and a repair. */
export const TIRE_WEAR: Partial<Record<SeriesName, typeof nascar.tireWear>> = { nascar: nascar.tireWear }
/** Games where a race has parts that give points too. */
export const STAGES: Partial<Record<SeriesName, typeof nascar.stages>> = { nascar: nascar.stages }
export const createEmergencies = (): Emergencies => nascar.emergencies.create()
export type Steering = nascar.laneSteering.Steering
export const createSteering = (): Steering => nascar.laneSteering.create()
/** Games where the stick chooses a side of the road, and the car steers itself. */
export const LANE_STEERING: Partial<Record<SeriesName, typeof nascar.laneSteering>> = { nascar: nascar.laneSteering }

/** Games where the car drives itself, and the player overtakes. */
export const DUELS: Partial<Record<SeriesName, typeof formula.overtaking>> = { formula: formula.overtaking }
export type Duel = formula.overtaking.Duel
export const createDuel = (): Duel => formula.overtaking.create()
/** Games that explain the buttons before the start. */
export const BRIEFING: Partial<Record<SeriesName, typeof formula.BRIEFING>> = { formula: formula.BRIEFING }
/** Games with other drivers who really race, and count for the places. */
export const FIELD: Partial<Record<SeriesName, typeof formula.field>> = { formula: formula.field }
export type Competitor = formula.field.Competitor
/** Games with other karts that take surprise boxes too, and count for the places. */
export const RIVALS: Partial<Record<SeriesName, typeof toys.rivals>> = { toys: toys.rivals }
export type Rival = toys.rivals.Rival
/** Games where a fast lap before the race decides who starts where. */
export const QUALIFYING: Partial<Record<SeriesName, typeof formula.qualifying>> = { formula: formula.qualifying }
export type Qualifying = formula.qualifying.Qualifying

/** How many laps or parts a race has. chosen: the laps from the menu. */
export const laps = (name: SeriesName, chosen: number) => SERIES[name].parts ?? chosen * (SERIES[name].lapsTimes ?? 1)
/** How many laps the running race has, with overtime. */
export const raceLaps = (state: { series: SeriesName, totalLaps: number, emergencies: Emergencies }) => laps(state.series, state.totalLaps) + state.emergencies.overtime
/** What one of them is called. */
export const lapWord = (name: SeriesName) => SERIES[name].parts ? 'Part' : 'Lap'

/** Players may move the autopilot this far away from what the race sets. */
const ROOM = 0.2
/** The least and the most autopilot in a race. */
export const autopilotLimits = (name: SeriesName) => ({ least: Math.max(0, SERIES[name].autopilot - ROOM), most: Math.min(1, SERIES[name].autopilot + ROOM) })
export const limitAutopilot = (name: SeriesName, autopilot: number) => { const { least, most } = autopilotLimits(name); return math.clamp(autopilot, least, most) }
