import * as THREE from 'three'
import * as style from '../../design/art-style/cartoon-kart/api.ts'
import type { State } from '../../game/api.ts'
import * as map from '../../map/api.ts'
import type { Batch } from '../figures.ts'
import { flag } from './flag.ts'

function cloth() {
  const geometry = new THREE.PlaneGeometry(3, 2, 12, 8).translate(-1.5, 1.48, 0).toNonIndexed()
  const points = geometry.getAttribute('position') as THREE.BufferAttribute, rest = points.clone()
  const shades = new THREE.BufferAttribute(new Float32Array(points.count * 3), 3).setUsage(THREE.DynamicDrawUsage)
  geometry.setAttribute('color', shades)
  const paint = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false, vertexColors: true })
  const colors = { green: 0x00ff64, yellow: 0xffdf00, white: 0xffffff, checkered: 0xffffff }
  const mesh = new THREE.Mesh(geometry, paint)
  points.setUsage(THREE.DynamicDrawUsage)
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(-1.5, 1.48, 0), 2.6)
  function wave(which: ReturnType<typeof flag>, seconds: number) {
    const checked = which === 'checkered'
    paint.color.setHex(colors[which])
    for (let i = 0; i < points.count; i++) {
      const along = -rest.getX(i) / 3, high = rest.getY(i)
      const ripple = seconds * 11 - along * 9 + high * 0.65
      const fold = Math.sin(ripple)
      // Six vertices per patch, two by two patches per square.
      const dark = checked && (Math.floor(i / 12) + Math.floor(i / 144)) % 2 === 0
      const shade = dark ? 0.008 : 0.83 + fold * 0.17
      shades.setXYZ(i, shade, shade, shade)
      points.setY(i, high + along * (0.18 * fold - 0.22))
      points.setZ(i, along * (0.44 * Math.cos(ripple) + 0.15 * Math.sin(ripple * 2)))
    }
    points.needsUpdate = shades.needsUpdate = true
  }
  return { mesh, wave }
}

export function createModel(track: map.Track, { block, person, build }: Batch) {
  const { cream, navy, orange, yellow } = style.COLORS
  const marshal = person(orange)
  marshal.body.position.set(0, 2.6, 0)
  marshal.body.rotation.y = Math.PI
  marshal.arms[1].rotation.z = 1.58
  marshal.arms[0].rotation.z = -0.42
  const tower = build(style.group(marshal.body,
    block(navy, [1.32, 2.5, 1.32], [0, 1.25, 0]),
    block(cream, [2, 0.32, 2], [0, 2.44, 0]),
    block(orange, [2.05, 0.16, 2.05], [0, 2.28, 0]),
    block(yellow, [1.36, 0.36, 1.36], [0, 1.76, 0])))
  const fabric = cloth(), pole = style.group(fabric.mesh,
    style.block([0.11, 3.02, 0.11], [0, 1, 0], style.paint(cream)),
    style.egg([0.14, 0.14, 0.14], [0, 2.53, 0], style.glow(yellow, 0.6)))
  pole.position.set(-0.74, 3.35, 0)
  const root = style.group(tower.root, pole)
  // Just before the left post of the start gate.
  const at = map.placeAt(track, -3, -track.wall)
  root.position.set(at.x, 0, at.z); root.rotation.y = at.heading
  root.scale.setScalar(1.5)                                                   // You pass it at 200 km/h
  function update(state: State, laps: number, seconds: number) {
    const swing = Math.sin(seconds * 5)
    marshal.arms[1].rotation.z = Math.PI / 2 + swing * 0.38
    marshal.head.rotation.z = swing * 0.12
    tower.update()
    pole.position.y = 3.35 + swing * 0.15
    pole.rotation.z = -0.14 + 0.21 * swing
    pole.rotation.x = 0.3 * Math.cos(seconds * 5)
    fabric.wave(flag(state, laps), seconds)
  }
  return { root, update }
}
