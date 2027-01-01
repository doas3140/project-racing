import type { Player } from '../game/api.ts'
import { hiss, ramp, volume } from './audio.ts'
import { explosion, tone } from './effects.ts'
import { engine } from './engine.ts'

export function playerSounds(context: AudioContext, output: AudioNode, noise: AudioBuffer, fire: AudioBuffer, side: number) {
  const pan = context.createStereoPanner(), loud = volume(context, output)
  pan.pan.value = side * 0.32
  pan.connect(loud)
  const drive = engine(context, pan, side * 6)
  const tires = hiss(context, pan, noise, 900, 12)
  const grass = hiss(context, pan, noise, 320)
  const flames = hiss(context, pan, fire, 1650)
  let bump = 0, holding: Player['pocket']['holding'] = null, parachute = 0, rocket = 0, shield = 0, wrecked = false, finished = false

  // alone: one person plays, so the computer's car is silent and the other one comes from the middle.
  function update({ car, racer, pocket }: Player, time: number, continuous: boolean, alone: boolean, bang: boolean, qualifying: boolean) {
    ramp(loud.gain, alone && side > 0 ? 0 : 1, time)
    ramp(pan.pan, alone ? 0 : side * 0.32, time)
    drive(car, time)
    const rolling = car.wrecked || car.air > 0.12 ? 0 : Math.min(1, Math.abs(car.speed) / 16)
    ramp(tires.frequency, 780 + 550 * car.slide, time)
    ramp(tires.gain, 0.48 * car.slide * rolling, time)
    ramp(grass.gain, car.onGrass ? 0.28 * rolling : 0, time)
    ramp(flames.gain, car.burning > 0 ? 0.52 : 0, time)

    if (continuous) {
      const hit = car.bump - bump
      if (!bang && hit > 0.5) tone(context, pan, time, 155, 0.32, Math.min(0.28, 0.06 + hit * 0.02), 46)
      if (!wrecked && car.wrecked > 0) explosion(context, pan, noise, time)
      if (!holding && pocket.holding) [780, 980, 1240].forEach((hz, i) => tone(context, pan, time + i * 0.07, hz, 0.12, 0.13))
      if (pocket.rocket > rocket) tone(context, pan, time, 190, 1.5, 0.26, 900)
      if (holding === 'repair' && !pocket.holding) [320, 320, 480].forEach((hz, i) => tone(context, pan, time + i * 0.11, hz, 0.09, 0.22))
      if (pocket.parachute > parachute) tone(context, pan, time, 900, 0.7, 0.2, 180)
      if (pocket.shield > shield) tone(context, pan, time, 420, 0.5, 0.18, 1100)
      if (!qualifying && !finished && racer.finished !== null) {
        tone(context, pan, time, 660, 0.32, 0.16)
        tone(context, pan, time + 0.09, 990, 0.5, 0.16)
      }
    }
    bump = car.bump
    holding = pocket.holding; parachute = pocket.parachute; rocket = pocket.rocket; shield = pocket.shield
    wrecked = car.wrecked > 0
    finished = racer.finished !== null
  }
  return { update, pan }
}
