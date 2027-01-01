import * as THREE from 'three'
import { assemble, block, cream, graphite, piece, trim } from './pieces.ts'

/** The steering wheel, and the column that holds it. */
export function controls() {
  const steering = assemble(
    piece(new THREE.TorusGeometry(0.19, 0.034, 8, 24), [0, 0, 0], trim),
    block([0.377, 0.054, 0.045], [0, 0, 0], graphite, 0.021),
    block([0.054, 0.19, 0.045], [0, -0.095, 0], graphite, 0.021),
    piece(new THREE.CylinderGeometry(0.065, 0.065, 0.086, 12), [0, 0, 0], cream).rotateX(Math.PI / 2))
  steering.position.set(0, 1.14, 0.32)
  steering.rotation.x = 0.7
  const column = assemble(piece(new THREE.CylinderGeometry(0.046, 0.046, 0.398, 12), [0, 1.012, 0.472], graphite).rotateX(-0.871))
  return { steering, column }
}
