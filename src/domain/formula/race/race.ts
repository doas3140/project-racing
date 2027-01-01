import { STILL, type Input } from "../../controls/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as car from "../car/api";
import * as computer from "../computer-driver/api";
import * as conditions from "../conditions/api";
import * as map from "../map/api";

export const LAPS = 6;
export const PIT_TIME = 2.6;
const FIELD = 6;

export interface Entry {
  car: car.Car;
  /** Empty for a player. */
  computer: computer.Computer | null;
  laps: math.LapCount;
  along: number;
  left: number;
  nextTires: car.TireKind;
  /** Seconds spent standing in the pit box. */
  service: number;
  serviced: boolean;
  actionHeld: boolean;
  lapTime: number;
  bestLap: number | null;
  finish: number | null;
}

export interface Race {
  dice: math.Dice;
  countdown: number;
  time: number;
  players: number;
  conditions: conditions.Conditions;
  entries: Entry[];
}

export function newRace({ players, seed }: { players: number; seed: number }): Race {
  const dice = { seed };
  const entries = Array.from({ length: FIELD }, (_, i): Entry => {
    // Players start at the back, so there is somebody to overtake.
    const slot = i < players ? FIELD - players + i : i - players;
    const along = map.circuit.length - 9 - slot * 9;
    const left = slot % 2 ? -2.6 : 2.6;
    const at = math.pointAt(map.circuit, along, left);
    return {
      car: car.newCar(at.x, at.z, at.heading),
      computer: i < players ? null : { skill: math.rollBetween(dice, 0.86, 0.95), lane: math.rollBetween(dice, -2.5, 2.5), team: i },
      laps: math.beforeStart(),
      along,
      left,
      nextTires: "hard",
      service: 0,
      serviced: false,
      actionHeld: false,
      lapTime: 0,
      bestLap: null,
      finish: null,
    };
  });
  return { dice, countdown: 4, time: 0, players, conditions: conditions.firstConditions(dice), entries };
}

export function stepRace(race: Race, inputs: Input[], dt: number): void {
  if (race.countdown > 0) race.countdown -= dt;
  const going = race.countdown <= 0;
  if (going) {
    race.time += dt;
    conditions.stepConditions(race.conditions, race.dice, dt);
  }
  race.entries.forEach((entry, i) => {
    const input = entry.computer
      ? computer.computerInput(entry.computer, entry.car, entry.along, entry.left, lookAround(race, entry), race.conditions)
      : (inputs[i] ?? STILL);
    if (!entry.computer) chooseTires(entry, input);
    if (going) stepEntry(race, entry, entry.finish === null ? input : { ...STILL, steer: input.steer, brake: 0.4 }, dt);
  });
  bumpCars(race);
}

function lookAround(race: Race, me: Entry): computer.Neighbor[] {
  const found: computer.Neighbor[] = [];
  for (const other of race.entries) {
    if (other === me) continue;
    const ahead = map.fromLine(math.wrapAlong(map.circuit, other.along - me.along));
    if (Math.abs(ahead) < 60) found.push({ ahead, left: other.left, speed: physics.speed(other.car.body) });
  }
  return found;
}

function chooseTires(entry: Entry, input: Input): void {
  if (input.action && !entry.actionHeld) {
    const next = (car.TIRE_ORDER.indexOf(entry.nextTires) + 1) % car.TIRE_ORDER.length;
    entry.nextTires = car.TIRE_ORDER[next]!;
  }
  entry.actionHeld = input.action;
}

function stepEntry(race: Race, entry: Entry, input: Input, dt: number): void {
  const { body } = entry.car;
  // A finished car that has stopped stays where it is.
  if (entry.finish !== null && physics.speed(body) < 1) return;
  car.driveCar(entry.car, input, map.groundAt(entry.along, entry.left), race.conditions, dt);
  const place = math.placeOf(map.circuit, body.x, body.z);
  entry.along = place.along;
  entry.left = place.left;
  if (entry.finish !== null) return;

  entry.lapTime += dt;
  if (math.countLap(entry.laps, map.circuit, entry.along)) {
    if (entry.laps.lap > 0) entry.bestLap = Math.min(entry.bestLap ?? Infinity, entry.lapTime);
    entry.lapTime = 0;
    if (entry.laps.lap >= LAPS) entry.finish = race.time;
  }
  visitPit(race, entry, dt);
}

/** Standing still in the pit lane changes the tires and repairs the wing. */
function visitPit(race: Race, entry: Entry, dt: number): void {
  if (!map.inPitLane(entry.along, entry.left)) {
    entry.service = 0;
    entry.serviced = false;
    return;
  }
  if (entry.serviced || physics.speed(entry.car.body) > 1.5) return;
  entry.service += dt;
  if (entry.service < PIT_TIME) return;
  entry.car.tires = { kind: entry.computer ? computer.bestTires(race.conditions) : entry.nextTires, wear: 0 };
  entry.car.damage = 0;
  entry.serviced = true;
}

function bumpCars(race: Race): void {
  race.entries.forEach((a, i) => {
    for (const b of race.entries.slice(i + 1)) {
      const hit = physics.bump(a.car.body, b.car.body, car.SIZE);
      if (hit < 3) continue;
      // Open wheels and thin wings break easily.
      for (const entry of [a, b]) entry.car.damage = Math.min(1, entry.car.damage + hit * 0.03);
    }
  });
}

/** Who is ahead, as entry numbers from first to last. */
export function order(race: Race): number[] {
  const distance = (e: Entry) => math.raceDistance(e.laps, map.circuit, e.along);
  return race.entries
    .map((entry, i) => ({ entry, i }))
    .sort((a, b) => {
      if (a.entry.finish !== null || b.entry.finish !== null) return (a.entry.finish ?? Infinity) - (b.entry.finish ?? Infinity);
      return distance(b.entry) - distance(a.entry);
    })
    .map(({ i }) => i);
}

export function raceOver(race: Race): boolean {
  return race.entries.slice(0, race.players).every((entry) => entry.finish !== null);
}
