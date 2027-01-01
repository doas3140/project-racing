import type { Car, Pedals } from '../../driving-physics/car/api.ts'
import type { Track } from '../../map/api.ts'

/** New tires last this many laps. So in a race of 10 laps, everybody stops once. */
const LAPS = 6.5
/** Sliding wears them out this much faster. */
const SLIDING = 1.5
/** Before this, a stop is a waste, so a car that drives wide by accident is not taken into the pits. */
const WORTH_IT = 0.33, DAMAGED = 0.3
/** From here on the screen warns you. */
const ALMOST_GONE = 0.78

/** With a burst tire nobody drives faster than this, in meters per second. */
const LIMP = 25
/** How hard the burst shakes the car. It also makes the noise and the sparks. */
const BANG = 14

/** One step of driving. car.wear goes from 0, new, to 1. Then a tire bursts. */
export function update(car: Car, track: Track, dt: number) {
  const before = car.wear
  car.wear = Math.min(1, before + Math.abs(car.speed) * dt * (1 + SLIDING * car.slide) / (LAPS * track.lap))
  if (before < 1 && isBurst(car)) car.bump = Math.max(car.bump, BANG)
}
/** Only the crew can help now. */
export const isBurst = ({ wear }: Car) => wear >= 1
/** What a car with a burst tire can still do. */
export const limp = (pedals: Pedals, { speed }: Car): Pedals => speed > LIMP ? { ...pedals, gas: 0, brake: Math.max(pedals.brake, 0.12) } : pedals
/** How many laps they still last. */
export const lapsLeft = ({ wear }: Car) => Math.max(0, 1 - wear) * LAPS
export const almostGone = ({ wear }: Car) => wear > ALMOST_GONE
/** Is there anything for the crew to do? */
export const worthIt = ({ wear, damage }: Car) => wear > WORTH_IT || damage > DAMAGED
/** Does a computer stop now? They don't all stop on the same lap, but early enough for a second try when another car is in the way, and never when their tires last until the finish. */
export function computerStops(car: Car, luck: number, metersLeft: number, track: Track) {
  const left = lapsLeft(car), needed = metersLeft / track.lap + 0.15
  return needed > left && (left < 1.75 || car.wear > 0.5 + 0.3 * luck)
}
