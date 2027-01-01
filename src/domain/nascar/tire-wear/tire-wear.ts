import type { Car } from '../../driving-physics/car/api.ts'
import type { Track } from '../../map/api.ts'

/** New tires last this many laps. So in a race of 10 laps, everybody stops once. */
const LAPS = 6
/** Sliding wears them out this much faster. */
const SLIDING = 1.5
/** Before this, a stop is a waste, so a car that drives wide by accident is not taken into the pits. */
const WORTH_IT = 0.33, DAMAGED = 0.3
/** From here on the screen warns you. */
const ALMOST_GONE = 0.78

/** One step of driving. car.wear goes from 0, new, to 1, worn out, and a little further. */
export const update = (car: Car, track: Track, dt: number) => { car.wear = Math.min(1.3, car.wear + Math.abs(car.speed) * dt * (1 + SLIDING * car.slide) / (LAPS * track.lap)) }
/** How many laps they still last. */
export const lapsLeft = ({ wear }: Car) => Math.max(0, 1 - wear) * LAPS
export const almostGone = ({ wear }: Car) => wear > ALMOST_GONE
/** Is there anything for the crew to do? */
export const worthIt = ({ wear, damage }: Car) => wear > WORTH_IT || damage > DAMAGED
/** Does a computer stop now? They don't all stop on the same lap, and never when their tires last until the finish. */
export const computerStops = (car: Car, luck: number, metersLeft: number, track: Track) => car.wear > 0.5 + 0.35 * luck && metersLeft / track.lap > lapsLeft(car) + 2
