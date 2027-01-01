import * as style from '../../design/art-style/cartoon-kart/api.ts'
import type { Model } from '../../driving-physics/car/api.ts'
import type { Player } from '../../game/api.ts'
import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'
import { STAND_SECONDS } from '../../race/pit-stop/api.ts'
import { WHEELS, wheel } from '../car/api.ts'
import type { Batch } from '../figures.ts'
import { job, run } from './steps.ts'

function mechanic({ block, disc, person }: Batch, color: string, index: number) {
  const { body, arms, feet, head } = person(color)
  const { yellow, navy, rubber, cream, metal } = style.COLORS
  const [x, z, radius, width] = WHEELS[index], side = Math.sign(z)
  const gun = style.group(block(yellow, [0.23, 0.24, 0.42], [0, 0, 0]), block(navy, [0.13, 0.29, 0.15], [0, -0.15, 0]),
    block(metal, [0.13, 0.13, 0.27], [0, 0, 0.31]))
  arms[1].add(gun)
  gun.position.set(0, -0.52, 0.14)
  gun.rotation.x = Math.PI / 2

  function spare(fresh: boolean) {
    const wheel = style.group(disc(rubber, radius, width, [0, 0, 0]), disc(fresh ? yellow : metal, radius * 0.78, width + 0.01, [0, 0, 0]),
      disc(navy, radius * 0.57, width + 0.02, [0, 0, 0]), block(cream, [width + 0.03, 0.12, radius * 0.91], [0, 0, 0]))
    function roll(t: number, lift: number) {
      const across = math.smoothstep(0, 0.32, t), away = math.smoothstep(0.23, 1, t)
      wheel.position.set(x + 0.54 * across, radius + 0.04 + lift * (1 - across), z + side * away * 4.3)
      wheel.rotation.x = side * away * 4.3 / radius
      wheel.scale.setScalar(t <= 0 ? 0 : 1 - math.smoothstep(0.78, 1, t))
    }
    return { wheel, roll }
  }
  const old = spare(false), fresh = spare(true)
  const root = style.group(body, old.wheel, fresh.wheel)

  function update(action: ReturnType<typeof job>, distance: number, done: number, lift: number, seconds: number) {
    const working = action === 'loosen' || action === 'tighten', cheer = action === 'cheer'
    const stride = action === 'run' ? Math.sin(seconds * 22 + index) : 0
    const hop = cheer ? Math.abs(Math.sin(seconds * 10 + index)) : 0
    const kick = working ? Math.sin(seconds * 57) * 0.035 : 0
    // Over the fence, then down the side of the car.
    const across = math.smoothstep(0, 0.7, distance)
    body.position.set(math.mix(-2.44, 2.15, across), 0.04 + Math.sin(across * Math.PI) * 1.85 + Math.abs(stride) * 0.14 + hop * 0.54,
      math.mix(side * 3.92, z - 0.34, math.smoothstep(0.68, 1, distance)))
    body.rotation.y = Math.PI * (0.5 - distance)
    head.rotation.y = Math.sin(seconds * 2 + index) * 0.28
    head.rotation.x = working ? 0.26 : 0
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1
      feet[i].position.y = 0.18 + Math.max(0, s * stride) * 0.26
      arms[i].rotation.z = s * (cheer ? 2.55 + Math.sin(seconds * 17) * 0.48 : 0)
      arms[i].rotation.x = working ? -Math.PI / 2 + (0.75 - lift - radius) + kick : stride * s * 0.93
    }
    gun.scale.setScalar(working ? 1 : 0)
    old.roll((done - 0.25) * 4, lift)
    fresh.roll((0.75 - done) * 4, lift)
  }
  return { root, update }
}

export function createModel(track: map.Track, i: number, color: string, model: Model, batch: Batch) {
  const pit = track.pitLane!, box = pit.boxes[i], at = map.placeAt(track, box, pit.box)
  const front = mechanic(batch, color, 1), back = mechanic(batch, color, 3)
  const { block, build } = batch
  const piston = block(style.COLORS.metal, [0.38, 1, 0.38], [0, 0, -1.78])
  const jack = style.group(piston, block(style.COLORS.yellow, [0.76, 0.16, 1.35], [0, 0.12, -2.04]),
    block(style.COLORS.navy, [0.16, 0.16, 1.2], [0, 0.21, -2.97]))
  const crew = build(style.group(front.root, back.root, jack))
  crew.root.position.set(at.x, 0, at.z); crew.root.rotation.y = at.heading
  const hubs = [wheel(model, 1), wheel(model, 3)]

  function update({ pit }: Player, seconds: number, racing: boolean) {
    if (!racing) { hubs[0].visible = hubs[1].visible = true; return false }
    const action = job(pit, box), distance = run(pit, box)
    const done = pit.lane?.step === 'standing' ? 1 - pit.changing / STAND_SECONDS : 0
    const lift = 0.43 * math.smoothstep(0, 0.16, done) * math.smoothstep(1, 0.84, done)
    model.root.position.y += lift
    jack.scale.setScalar(Math.min(1, lift * 16))
    piston.scale.y = 0.17 + lift
    piston.position.y = 0.13 + piston.scale.y / 2
    hubs[0].visible = hubs[1].visible = done <= 0.25 || done >= 0.75
    front.update(action, distance, done, lift, seconds)
    back.update(action, distance, done, lift, seconds)
    crew.update()
    return done >= 0.75
  }
  return { root: crew.root, update }
}
