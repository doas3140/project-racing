import * as THREE from 'three'
import * as style from '../../design/art-style/cartoon-kart/api.ts'
import type { Model } from '../../driving-physics/car/api.ts'
import { RUBBER_SECONDS, type StockCar } from '../tire-wear/api.ts'
import { WHEELS } from './car.ts'

/** Find the hub at its axle before the wheels start moving. */
export function wheel(model: Model, index: number) {
  const [x, z] = WHEELS[index]
  return model.root.children.find(part => part.position.x === x && part.position.z === z)!
}

export function createFlat(model: Model, strip: THREE.Mesh) {
  const [x, z, radius] = WHEELS[3]
  const hub = wheel(model, 3)
  const body = model.seat.parent!.parent!
  const pieces = new THREE.InstancedMesh(strip.geometry, strip.material, 6)
  const piece = new THREE.Object3D()
  pieces.frustumCulled = false
  model.root.add(pieces)

  // The car model sets the normal pose first, including after a repair.
  return function update(car: StockCar, show: boolean, driving: boolean) {
    const flat = show && car.wear >= 1
    const t = (car.burstSeconds ?? RUBBER_SECONDS) / RUBBER_SECONDS
    pieces.visible = flat && driving && t < 1
    if (!flat) return
    const wobble = Math.sin(car.wheelTurn * 2)
    hub.scale.set(1.34, 0.46, 1.08)
    hub.position.y = radius * 0.46
    hub.rotation.z = 0.2 * wobble
    hub.rotation.y = Math.cos(car.wheelTurn) * 0.14
    body.rotation.z -= 0.115 + wobble * 0.015
    body.rotation.x -= 0.055
    body.position.y -= 0.093
    if (!pieces.visible) return
    for (let i = 0; i < pieces.count; i++) {
      piece.position.set(x + (i - 1) * 1.1 * t, 0.22 + (6 + i) * t * (1 - t), z - (4 + i * 0.52) * t)
      piece.rotation.set(t * (14 + i), i + t * 9, t * 16)
      piece.scale.setScalar(1 - t * t)
      piece.updateMatrix()
      pieces.setMatrixAt(i, piece.matrix)
    }
    pieces.instanceMatrix.needsUpdate = true
  }
}

export const rubber = () => style.block([0.17, 0.085, 0.52], [0, 0, 0], style.paint(style.COLORS.rubber), 0.035)
