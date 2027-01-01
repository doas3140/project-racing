import type { Player } from '../game/api.ts'
import { hiss, ramp } from './audio.ts'
import { explosion, tone } from './effects.ts'
import { engine } from './engine.ts'

export function playerSounds(context: AudioContext, output: AudioNode, noise: AudioBuffer, fire: AudioBuffer, side: number) {
  const pan = context.createStereoPanner()
  pan.pan.value = side * 0.32
  pan.connect(output)
  const drive = engine(context, pan, side * 6)
  const tires = hiss(context, pan, noise, 900, 12)
  const grass = hiss(context, pan, noise, 320)
  const flames = hiss(context, pan, fire, 1650)
  let bump = 0, holding = false, rocket = 0, shield = 0, wrecked = false, finished = false

  return ({ car, racer, pocket }: Player, time: number, continuous: boolean) => {
    drive(car, time)
    const rolling = car.wrecked || car.air > 0.12 ? 0 : Math.min(1, Math.abs(car.speed) / 16)
    ramp(tires.frequency, 780 + 550 * car.slide, time)
    ramp(tires.gain, 0.48 * car.slide * rolling, time)
    ramp(grass.gain, car.onGrass ? 0.28 * rolling : 0, time)
    ramp(flames.gain, car.burning > 0 ? 0.52 : 0, time)

    if (continuous) {
      const hit = car.bump - bump
      if (hit > 0.5) tone(context, pan, time, 155, 0.32, Math.min(0.28, 0.06 + hit * 0.02), 46)
      if (!wrecked && car.wrecked > 0) explosion(context, pan, noise, time)
      if (!holding && pocket.holding) [780, 980, 1240].forEach((hz, i) => tone(context, pan, time + i * 0.07, hz, 0.12, 0.13))
      if (pocket.rocket > rocket) tone(context, pan, time, 190, 1.5, 0.26, 900)
      if (pocket.shield > shield) tone(context, pan, time, 420, 0.5, 0.18, 1100)
      if (!finished && racer.finished !== null) {
        tone(context, pan, time, 660, 0.32, 0.16)
        tone(context, pan, time + 0.09, 990, 0.5, 0.16)
      }
    }
    bump = car.bump
    holding = !!pocket.holding; rocket = pocket.rocket; shield = pocket.shield
    wrecked = car.wrecked > 0
    finished = racer.finished !== null
  }
}
