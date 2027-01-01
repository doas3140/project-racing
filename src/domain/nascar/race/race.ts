import { STILL, type Input } from "../../controls/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as car from "../car/api";
import * as computer from "../computer-driver/api";
import * as conditions from "../conditions/api";
import * as map from "../map/api";
import { noCaution, reportCrash, speedLimit, stepCaution, type Caution } from "./caution";

export const LAPS = 10;
export const TIRE_TIME = 5;
const FIELD = 12;
const DRAFT_REACH = 32;

export interface Entry {
  car: car.Car;
  /** Empty for a player. */
  computer: computer.Computer | null;
  laps: math.LapCount;
  place: math.Place;
  distance: number;
  /** Seconds left of a tire change. */
  tireChange: number;
  /** One tire change per caution. */
  changedIn: number;
  finish: number | null;
}

export interface Race {
  dice: math.Dice;
  countdown: number;
  time: number;
  players: number;
  conditions: conditions.Conditions;
  caution: Caution;
  entries: Entry[];
}

export function newRace({ players, seed }: { players: number; seed: number }): Race {
  const dice = { seed };
  const entries = Array.from({ length: FIELD }, (_, i): Entry => {
    // Players start in the middle of the pack, with cars all around them.
    const slot = (i + 6) % FIELD;
    const along = map.oval.length - 8 - Math.floor(slot / 2) * 9;
    const left = slot % 2 ? -2.5 : 2.5;
    const at = math.pointAt(map.oval, along, left);
    const laps = math.beforeStart();
    return {
      car: car.newCar(at.x, at.z, at.heading),
      computer:
        i < players ? null : { skill: math.rollBetween(dice, 0.93, 0.985), lane: left, habit: math.rollBetween(dice, -1.5, 1.5) },
      laps,
      place: { along, left, heading: at.heading },
      distance: math.raceDistance(laps, map.oval, along),
      tireChange: 0,
      changedIn: 0,
      finish: null,
    };
  });
  return { dice, countdown: 4, time: 0, players, conditions: conditions.firstConditions(), caution: noCaution(), entries };
}

export function stepRace(race: Race, inputs: Input[], dt: number): void {
  if (race.countdown > 0) {
    race.countdown -= dt;
    return;
  }
  race.time += dt;
  stepCaution(race.caution, dt);
  conditions.stepConditions(race.conditions, race.caution.left === 0, dt);

  const neighbors = race.entries.map((entry) => lookAround(race, entry));
  race.entries.forEach((entry, i) => (entry.car.draft = draftOf(entry, neighbors[i]!)));
  race.entries.forEach((entry, i) => stepEntry(race, entry, neighbors[i]!, inputs[i] ?? STILL, dt));
  bumpCars(race);
}

function lookAround(race: Race, me: Entry): computer.Neighbor[] {
  const found: computer.Neighbor[] = [];
  for (const other of race.entries) {
    if (other === me) continue;
    let ahead = other.place.along - me.place.along;
    if (ahead > map.oval.length / 2) ahead -= map.oval.length;
    if (ahead < -map.oval.length / 2) ahead += map.oval.length;
    if (Math.abs(ahead) < 80) found.push({ ahead, left: other.place.left, speed: physics.speed(other.car.body) });
  }
  return found;
}

/** A car close in front opens a hole in the air. A car close behind helps a little too. */
function draftOf(me: Entry, neighbors: computer.Neighbor[]): number {
  let best = 0;
  for (const { ahead, left } of neighbors) {
    const beside = math.clamp(1.6 - Math.abs(left - me.place.left) / 1.8, 0, 1);
    if (ahead > 3 && ahead < DRAFT_REACH) best = Math.max(best, beside * (1 - (ahead - 3) / DRAFT_REACH));
    if (ahead < -3 && ahead > -8) best = Math.max(best, beside * 0.3);
  }
  return best;
}

function stepEntry(race: Race, entry: Entry, neighbors: computer.Neighbor[], input: Input, dt: number): void {
  const yellow = race.caution.left > 0;
  // A finished player lets the computer bring the car home.
  const driver = entry.computer ?? { skill: 0.7, lane: entry.place.left, habit: 0 };
  const byComputer = entry.computer !== null || entry.finish !== null;
  const used = byComputer ? computer.computerInput(driver, entry.car, entry.place, neighbors, race.conditions, !yellow, dt) : input;

  const wantsTires = entry.computer ? entry.car.wear > 0.3 || entry.car.damage > 0.4 : input.action;
  if (yellow && wantsTires && entry.changedIn !== race.caution.count) {
    entry.changedIn = race.caution.count;
    entry.tireChange = TIRE_TIME;
  }
  if (entry.tireChange > 0) {
    entry.tireChange = Math.max(0, entry.tireChange - dt);
    if (entry.tireChange === 0) {
      entry.car.wear = 0;
      entry.car.damage *= 0.4;
    }
  }

  const limit = speedLimit(race.caution, yellow ? gapAhead(race, entry) : Infinity, entry.tireChange > 0);
  car.driveCar(entry.car, used, entry.place, race.conditions, limit, dt);
  entry.place = math.placeOf(map.oval, entry.car.body.x, entry.car.body.z);
  crash(race, entry, car.touchWalls(entry.car, entry.place));

  math.countLap(entry.laps, map.oval, entry.place.along);
  entry.distance = math.raceDistance(entry.laps, map.oval, entry.place.along);
  if (entry.finish === null && entry.laps.lap >= LAPS) entry.finish = race.time;
}

/** Distance to the next car in the race order. Cars that change tires may be passed. */
function gapAhead(race: Race, me: Entry): number {
  let gap = Infinity;
  for (const other of race.entries) {
    if (other === me || other.tireChange > 0) continue;
    const ahead = other.distance - me.distance;
    if (ahead > 0) gap = Math.min(gap, ahead);
  }
  return gap;
}

function crash(race: Race, entry: Entry, hit: number): void {
  // Rubbing is part of racing. Only real hits bend metal.
  if (hit < 2.5) return;
  entry.car.damage = Math.min(1, entry.car.damage + hit * 0.014);
  reportCrash(race.caution, hit);
}

function bumpCars(race: Race): void {
  race.entries.forEach((a, i) => {
    for (const b of race.entries.slice(i + 1)) {
      const hit = physics.bump(a.car.body, b.car.body, car.SIZE, 0.1);
      if (hit === 0) continue;
      crash(race, a, hit);
      crash(race, b, hit);
    }
  });
}

/** Who is ahead, as entry numbers from first to last. */
export function order(race: Race): number[] {
  return race.entries
    .map((entry, i) => ({ entry, i }))
    .sort((a, b) => {
      if (a.entry.finish !== null || b.entry.finish !== null) return (a.entry.finish ?? Infinity) - (b.entry.finish ?? Infinity);
      return b.entry.distance - a.entry.distance;
    })
    .map(({ i }) => i);
}

export function raceOver(race: Race): boolean {
  return race.entries.slice(0, race.players).every((entry) => entry.finish !== null);
}
