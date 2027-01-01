import type { Car } from '../driving-physics/car/api.ts'
import { ramp, volume } from './audio.ts'
import { pitch } from './mix.ts'

export function engine(context: AudioContext, output: AudioNode, detune: number) {
  const motor = context.createOscillator(), rumble = context.createOscillator()
  const filter = context.createBiquadFilter(), level = volume(context, output)
  motor.type = 'sawtooth'
  rumble.type = 'triangle'
  motor.detune.value = rumble.detune.value = detune
  filter.type = 'lowpass'
  filter.Q.value = -4
  motor.connect(filter)
  rumble.connect(filter)
  filter.connect(level)
  motor.start()
  rumble.start()

  return (car: Car | undefined, time: number, loudness = 1) => {
    if (!car) return ramp(level.gain, 0, time)
    const hz = pitch(car.kind, car.speed), gas = car.push > 0
    // A close pair beats roughly on the truck. The stock car has a deep sub-octave.
    const ratio = car.kind === 'truck' ? 0.91 : car.kind === 'stock-car' ? 0.5 : 1.99
    ramp(motor.frequency, hz, time)
    ramp(rumble.frequency, hz * ratio, time)
    ramp(filter.frequency, hz * (gas ? 3 : 2) + 100, time)
    ramp(level.gain, car.wrecked ? 0 : loudness * (gas ? 0.065 : 0.032), time, 0.06)
  }
}
