import * as THREE from 'three'
import { COLORS, paint } from '../../design/art-style/cartoon-kart/api.ts'
import { alloy, assemble, block, cream, graphite, piece, sides, trim, type Surface } from '../../driving-physics/car/pieces.ts'

/** All parts of the truck: a cab, an open back with a spare wheel, and a huge engine that sticks out. */
export const createParts = (color: string, brakeLight: Surface, headLight: Surface) => ({
  body: body(color), nose: nose(color, headLight), engine: engine(), rearWing: rollBar(headLight), bumper: bumper(brakeLight),
})

function body(color: string) {
  const enamel = paint(color, 0.28), inside = paint('#393543', 0.84), rubber = paint(COLORS.rubber, 0.9)
  return assemble(
    block([1.1, 0.2, 3.3], [0, 0.28, 0], graphite, 0.06),
    block([1.9, 0.12, 1.5], [0, 0.42, 0.02], inside, 0.04),
    block([1.84, 0.12, 1.12], [0, 0.6, -1.26], inside, 0.04),                            // Floor of the open back
    block([1.94, 0.66, 0.12], [0, 0.82, -0.7], enamel, 0.05, 2),
    block([1.94, 0.5, 0.1], [0, 0.82, -1.8], enamel, 0.04, 2),
    block([1.78, 0.12, 1.06], [0, 1.74, -0.14], enamel, 0.05, 2),
    block([0.5, 0.122, 1.07], [0, 1.745, -0.14], cream, 0.05, 2),
    block([1.7, 0.1, 0.16], [0, 1.02, 0.68], trim, 0.04),
    piece(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 18), [0, 0.86, -1.26], rubber).rotateX(0.14),
    piece(new THREE.CylinderGeometry(0.24, 0.24, 0.38, 14), [0, 0.87, -1.26], cream).rotateX(0.14),
    ...sides.flatMap(s => [
      block([0.16, 0.66, 1.4], [s * 0.92, 0.7, 0.04], enamel, 0.07, 2),
      block([0.03, 0.2, 1.34], [s * 1, 0.66, 0.04], cream, 0.012),
      block([0.12, 0.5, 1.14], [s * 0.93, 0.82, -1.26], enamel, 0.05, 2),
      block([0.12, 0.8, 0.13], [s * 0.8, 1.36, 0.5], enamel, 0.04).rotateX(-0.5),
      block([0.14, 0.78, 0.2], [s * 0.8, 1.36, -0.62], enamel, 0.05),
      ...[1.19, -1.19].map(z => block([0.62, 0.1, 1.16], [s * 1.2, 1.02, z], trim, 0.045, 2)),   // Over the wheels
      block([0.2, 0.1, 1.05], [s * 1.06, 0.3, 0.02], graphite, 0.045),                  // A step to climb in
    ]))
}

function nose(color: string, lamps: Surface) {
  const enamel = paint(color, 0.28)
  return assemble(
    block([1.9, 0.56, 1.12], [0, 0.68, 1.24], enamel, 0.12, 2),
    block([1.1, 0.3, 0.06], [0, 0.72, 1.81], trim, 0.03),
    ...[-0.36, -0.12, 0.12, 0.36].map(x => block([0.07, 0.26, 0.04], [x, 0.72, 1.845], alloy, 0.015)),
    block([2, 0.18, 0.16], [0, 0.36, 1.84], graphite, 0.06),
    ...sides.flatMap(s => [
      block([0.3, 0.26, 0.06], [s * 0.74, 0.74, 1.815], lamps, 0.05),
      block([0.09, 0.62, 0.08], [s * 0.34, 0.6, 1.93], graphite, 0.035),
    ]))
}

function engine() {
  return assemble(
    block([0.78, 0.26, 0.6], [0, 1.04, 1.16], graphite, 0.07, 2),
    block([0.5, 0.2, 0.44], [0, 1.24, 1.16], alloy, 0.06, 2),
    block([0.56, 0.18, 0.3], [0, 1.42, 1.2], paint(COLORS.yellow, 0.4), 0.06, 2),
    ...sides.flatMap(s => [0.98, 1.12, 1.26].map(z => piece(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), [s * 0.5, 1.12, z], alloy).rotateZ(s * 0.7))),
    ...sides.map(s => piece(new THREE.CylinderGeometry(0.07, 0.07, 1.25, 10), [s * 0.86, 1.5, -0.82], alloy)))
}

/** A bar behind the cab, with four big lamps on top. */
function rollBar(lamps: Surface) {
  return assemble(
    block([1.8, 0.1, 0.11], [0, 1.94, -0.72], graphite, 0.04),
    ...sides.map(s => block([0.1, 1, 0.11], [s * 0.72, 1.45, -0.78], graphite, 0.04)),
    ...[-0.6, -0.2, 0.2, 0.6].flatMap(x => [block([0.3, 0.28, 0.12], [x, 2.1, -0.72], trim, 0.05, 2), block([0.22, 0.2, 0.04], [x, 2.1, -0.645], lamps, 0.03)]),
    piece(new THREE.CylinderGeometry(0.02, 0.025, 1.5, 6), [0.84, 2, -1.7], cream),
    block([0.04, 0.34, 0.5], [0.84, 2.58, -1.96], paint(COLORS.yellow, 0.7), 0.015))
}

function bumper(lamps: Surface) {
  return assemble(
    block([1.96, 0.2, 0.2], [0, 0.44, -1.88], cream, 0.08, 2),
    ...sides.flatMap(s => [
      block([0.3, 0.22, 0.06], [s * 0.74, 0.84, -1.87], lamps, 0.04),
      piece(new THREE.TorusGeometry(0.1, 0.035, 6, 12), [s * 0.34, 0.3, -1.95], paint('#e02a1c', 0.5)),
    ]))
}
