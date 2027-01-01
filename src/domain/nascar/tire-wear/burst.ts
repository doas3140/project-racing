import type { Car } from '../../driving-physics/car/api.ts'
import type { Track } from '../../map/api.ts'
import * as tires from './tire-wear.ts'

export type StockCar = Car & { burstSeconds?: number }
export const RUBBER_SECONDS = 0.55

/** Remember the bang. A bump later must not throw more rubber. */
export function update(car: StockCar, track: Track, dt: number) {
  const flat = tires.isBurst(car)
  tires.update(car, track, dt)
  if (!flat && tires.isBurst(car)) car.burstSeconds = 0
  else if (car.burstSeconds !== undefined) {
    car.burstSeconds += dt
    if (!tires.isBurst(car) || car.burstSeconds >= RUBBER_SECONDS) delete car.burstSeconds
  }
}
