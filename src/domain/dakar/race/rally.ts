import { STILL, type Input } from "../../controls/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as car from "../car/api";
import * as computer from "../computer-driver/api";
import * as conditions from "../conditions/api";
import * as map from "../map/api";

export const STAGES = 3;
export const MISSED_PENALTY = 60;
const FIELD = 5;
const BREAK_TIME = 8;
/** The depot stands next to the third waypoint. */
const DEPOT_STOP = 3;
/** Used for the time of computer drivers that are still on the way when the players are done. */
const USUAL_SPEED = 21;

export interface Entry {
  truck: car.Truck;
  /** Empty for a player. */
  computer: computer.Computer | null;
  /** The next waypoint to reach. */
  next: number;
  missed: number;
  /** Time of this stage without penalties, once it is finished. */
  stageTime: number | null;
  /** All finished stages together, with penalties. */
  total: number;
  refuelling: boolean;
}

export interface Rally {
  dice: math.Dice;
  seed: number;
  stage: number;
  countdown: number;
  time: number;
  /** Counts down between two stages. */
  rest: number;
  done: boolean;
  players: number;
  conditions: conditions.Conditions;
  entries: Entry[];
}

export function desertOfRally(rally: Rally): map.Desert {
  return map.desertOf(rally.seed + rally.stage * 977);
}

export function newRally({ players, seed }: { players: number; seed: number }): Rally {
  const dice = { seed };
  const rally: Rally = {
    dice,
    seed,
    stage: 0,
    countdown: 0,
    time: 0,
    rest: 0,
    done: false,
    players,
    conditions: conditions.conditionsOf(0, dice),
    entries: Array.from({ length: FIELD }, (_, i) => ({
      truck: car.newTruck(0, 0, 0, 0),
      computer: i < players ? null : { nerve: math.rollBetween(dice, 0.78, 0.95), repairs: false },
      next: 0,
      missed: 0,
      stageTime: null,
      total: 0,
      refuelling: false,
    })),
  };
  startStage(rally, 0);
  return rally;
}

function startStage(rally: Rally, stage: number): void {
  rally.stage = stage;
  rally.countdown = 4;
  rally.time = 0;
  rally.rest = 0;
  rally.conditions = conditions.conditionsOf(stage, rally.dice);
  const desert = desertOfRally(rally);
  const { heading } = desert.start;
  rally.entries.forEach((entry, i) => {
    const side = (i - (FIELD - 1) / 2) * 5;
    const x = desert.start.x + Math.cos(heading) * side;
    const z = desert.start.z - Math.sin(heading) * side;
    // The crew only has time for half of the repairs, so damage follows you to the next stage.
    const damage = entry.truck.damage / 2;
    entry.truck = { ...car.newTruck(x, z, heading, map.heightAt(desert, x, z)), damage };
    entry.next = 0;
    entry.missed = 0;
    entry.stageTime = null;
    entry.refuelling = false;
  });
}

export function stepRally(rally: Rally, inputs: Input[], dt: number): void {
  if (rally.done) return;
  if (rally.rest > 0) {
    rally.rest -= dt;
    if (rally.rest <= 0) startStage(rally, rally.stage + 1);
    return;
  }
  if (rally.countdown > 0) {
    rally.countdown -= dt;
    return;
  }
  rally.time += dt;
  conditions.stepConditions(rally.conditions, rally.dice, dt);
  const desert = desertOfRally(rally);
  rally.entries.forEach((entry, i) => stepEntry(rally, entry, desert, inputs[i] ?? STILL, dt));
  bumpTrucks(rally);
  if (rally.entries.slice(0, rally.players).every((entry) => entry.stageTime !== null)) endStage(rally, desert);
}

function stepEntry(rally: Rally, entry: Entry, desert: map.Desert, input: Input, dt: number): void {
  const { truck } = entry;
  if (entry.stageTime !== null) {
    if (physics.speed(truck.body) > 0.5 || truck.flying) car.driveTruck(truck, { ...STILL, brake: 1 }, desert, rally.conditions, dt);
    return;
  }
  const refuels = entry.computer !== null && entry.next === DEPOT_STOP && truck.fuel < 0.6;
  const atDepot = Math.hypot(truck.body.x - desert.depot.x, truck.body.z - desert.depot.z) < map.DEPOT_REACH;
  const stops = entry.computer !== null && atDepot && (refuels || entry.refuelling) && truck.fuel < 0.95;
  const used = stops ? { ...STILL, brake: physics.forwardSpeed(truck.body) > 0.5 ? 1 : 0 } : entry.computer ? computer.computerInput(entry.computer, truck, goalOf(entry, desert), desert, rally.conditions) : input;
  car.driveTruck(truck, used, desert, rally.conditions, dt);
  visitDepot(entry, desert, dt);
  reachWaypoints(rally, entry, desert);
}

/** Computer drivers turn off to the depot when they are low on fuel. */
function goalOf(entry: Entry, desert: map.Desert): math.Point {
  const needsFuel = entry.next === DEPOT_STOP && entry.truck.fuel < 0.6;
  return needsFuel ? desert.depot : desert.waypoints[entry.next]!;
}

function visitDepot(entry: Entry, desert: map.Desert, dt: number): void {
  const { body } = entry.truck;
  const near = Math.hypot(body.x - desert.depot.x, body.z - desert.depot.z) < map.DEPOT_REACH;
  entry.refuelling = near && physics.speed(body) < 3 && entry.truck.fuel < 1;
  if (entry.refuelling) entry.truck.fuel = Math.min(1, entry.truck.fuel + dt * 0.22);
}

/** Waypoints may be skipped, but every one that is missed costs time. */
function reachWaypoints(rally: Rally, entry: Entry, desert: map.Desert): void {
  const { body } = entry.truck;
  for (let i = entry.next; i < desert.waypoints.length; i++) {
    const point = desert.waypoints[i]!;
    if (Math.hypot(body.x - point.x, body.z - point.z) > map.WAYPOINT_REACH) continue;
    entry.missed += i - entry.next;
    entry.next = i + 1;
    if (entry.next === desert.waypoints.length) entry.stageTime = rally.time;
    return;
  }
}

function endStage(rally: Rally, desert: map.Desert): void {
  for (const entry of rally.entries) {
    entry.stageTime ??= rally.time + wayLeft(entry, desert) / USUAL_SPEED;
    entry.total += entry.stageTime + entry.missed * MISSED_PENALTY;
  }
  if (rally.stage + 1 >= STAGES) rally.done = true;
  else rally.rest = BREAK_TIME;
}

function wayLeft(entry: Entry, desert: map.Desert): number {
  let at: math.Point = entry.truck.body;
  let sum = 0;
  for (const point of desert.waypoints.slice(entry.next)) {
    sum += Math.hypot(point.x - at.x, point.z - at.z);
    at = point;
  }
  return sum;
}

function bumpTrucks(rally: Rally): void {
  rally.entries.forEach((a, i) => {
    for (const b of rally.entries.slice(i + 1)) {
      const hit = physics.bump(a.truck.body, b.truck.body, car.SIZE);
      if (hit < 4) continue;
      for (const entry of [a, b]) entry.truck.damage = Math.min(1, entry.truck.damage + hit * 0.01);
    }
  });
}

/** The time that counts now: finished stages, this stage and penalties. */
export function rallyTime(rally: Rally, entry: Entry): number {
  if (rally.rest > 0 || rally.done) return entry.total;
  return entry.total + (entry.stageTime ?? rally.time) + entry.missed * MISSED_PENALTY;
}

/** Who leads, as entry numbers from first to last. On the way, the distance left counts as time. */
export function order(rally: Rally): number[] {
  const desert = desertOfRally(rally);
  const expected = (entry: Entry) =>
    rallyTime(rally, entry) + (rally.rest > 0 || rally.done || entry.stageTime !== null ? 0 : wayLeft(entry, desert) / USUAL_SPEED);
  return rally.entries
    .map((entry, i) => ({ i, time: expected(entry) }))
    .sort((a, b) => a.time - b.time)
    .map(({ i }) => i);
}

export function rallyOver(rally: Rally): boolean {
  return rally.done;
}
