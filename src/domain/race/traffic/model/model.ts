import * as THREE from 'three'
import * as style from '../../../design/art-style/cartoon-kart/api.ts'
import * as cars from '../../../driving-physics/car/api.ts'
import type { CarKind } from '../../../driving-physics/car/kinds/api.ts'
import { COUNT, type Rival } from '../traffic.ts'

/** Players are red and blue, so nobody else is. */
export const COLORS = ['#f7b71d', '#36a852', '#f07d1a', '#8b4fc9', '#f2efe6', '#19b5b0', '#ef6aa8']

/** Robots drive these cars. */
function robot(color: string) {
  const metal = style.paint('#b9c3cc', 0.35, 0.5), dark = style.paint(style.COLORS.dark, 0.6), eyes = style.glow('#7df3ff', 2.5), tip = style.glow(color, 1.5)
  return style.group(
    style.block([0.62, 0.62, 0.46], [0, 0.42, 0], metal), style.block([0.66, 0.5, 0.52], [0, 1.08, 0], metal), style.block([0.52, 0.22, 0.06], [0, 1.12, 0.25], dark, 0.03),
    style.egg([0.07, 0.07, 0.04], [-0.13, 1.12, 0.29], eyes), style.egg([0.07, 0.07, 0.04], [0.13, 1.12, 0.29], eyes),
    style.stick([0, 1.3, 0], [0, 1.52, 0], 0.025, dark), style.egg([0.07, 0.07, 0.07], [0, 1.56, 0], tip))
}

/** All computer cars of a race. */
export function createTraffic(kind: CarKind) {
  const root = new THREE.Group(), models = Array.from({ length: COUNT }, (_, i) => {
    const model = cars.createModel(COLORS[i % COLORS.length], kind, i + 3)
    model.seat.add(robot(COLORS[i % COLORS.length]))
    root.add(model.root)
    return model
  })
  /** rest: seconds since the last whole step of the game. */
  function update(rivals: Rival[], rest: number, now: { night: number, seconds: number, dt: number }) {
    models.forEach((model, i) => {
      const car = rivals[i]?.car
      model.root.visible = !!car
      if (!car) return
      model.root.position.set(car.x + car.vx * rest, 0, car.z + car.vz * rest)
      model.root.rotation.y = car.heading + car.turn * rest
      model.animate(car, { changing: false, braking: car.push < -3, ...now })
    })
  }
  return { root, update }
}
