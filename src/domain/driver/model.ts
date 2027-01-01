import * as THREE from 'three'
import * as style from '../design/art-style/cartoon-kart/api.ts'
import * as math from '../math/api.ts'
import type { Driver } from './driver.ts'
import * as penguin from './penguin/api.ts'
import * as polarBear from './polar-bear/api.ts'

export type Body = { torso: THREE.Object3D, head: THREE.Object3D, arms: THREE.Object3D[] }
const BODIES = { penguin, 'polar-bear': polarBear }
const LINKS = 7

/** The animal in the seat, with a scarf that shows how strong the air is. */
export function createModel(driver: Driver) {
  const { torso, head, arms } = BODIES[driver].create()
  const yellow = style.paint(style.COLORS.yellow, 0.9), cream = style.paint(style.COLORS.cream, 0.9)
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.11, 12, 28), yellow)
  collar.rotation.x = Math.PI / 2
  collar.position.y = 0.84
  collar.castShadow = true
  const scarf = new THREE.Group(), links: THREE.Object3D[] = []
  let parent: THREE.Object3D = scarf
  for (let i = 0; i < LINKS; i++) {
    const link = new THREE.Group()
    link.position.z = i ? -0.15 : 0
    link.add(style.block([0.22 + i * 0.012, 0.05, 0.17], [0, 0, -0.075], i % 2 ? cream : yellow, 0.02))
    parent.add(link)
    links.push(link)
    parent = link
  }
  scarf.position.set(0.16, 0.86, -0.3)
  const root = style.group(torso, head, collar, scarf, ...arms)

  /** steer: -1 to 1. look: angle to something interesting, or null. air: speed of the air from the front. side: air from the side. */
  function animate({ steer, look, air, side, seconds, dt }: { steer: number, look: number | null, air: number, side: number, seconds: number, dt: number }) {
    const idle = Math.sin(seconds * 0.7) * 0.12
    head.rotation.y = math.ease(head.rotation.y, math.clamp(look ?? -steer * 0.75 + idle, -1.25, 1.25), 7, dt)
    head.rotation.z = math.ease(head.rotation.z, steer * 0.16, 6, dt)
    torso.rotation.z = math.ease(torso.rotation.z, -steer * 0.1, 6, dt)
    arms.forEach((arm, i) => { arm.rotation.x = math.ease(arm.rotation.x, (i ? 1 : -1) * steer * 0.35, 12, dt) })
    const lift = math.clamp(Math.abs(air) / 26), flap = 0.1 + lift * 0.22
    links.forEach((link, i) => {
      link.rotation.x = (i === 0 ? math.mix(-1.35, 0.05, lift) : 0) + Math.sin(seconds * (5 + lift * 13) - i * 0.95) * flap * (i ? 0.7 : 0.4)
      link.rotation.y = (i === 0 ? math.clamp(side * 0.05, -0.9, 0.9) : 0) + Math.sin(seconds * (3 + lift * 7) - i * 0.8) * flap * 0.5
    })
  }
  return { root, animate }
}
export type Model = ReturnType<typeof createModel>
