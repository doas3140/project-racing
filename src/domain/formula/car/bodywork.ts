import * as THREE from 'three'
import { COLORS, paint } from '../../design/art-style/cartoon-kart/api.ts'
import { alloy, assemble, block, cream, graphite, sides, trim, turned, type Spot, type Surface } from '../../driving-physics/car/pieces.ts'

/** All parts of the car. Each one can be swapped. */
export const createParts = (color: string, brakeLight: Surface, headLight: Surface) => ({
  body: body(color), nose: nose(color, headLight), engine: engine(), rearWing: rearWing(color), bumper: bumper(brakeLight),
})

function body(color: string) {
  const enamel = paint(color, 0.28), cushion = paint('#393543', 0.84)
  return assemble(
    block([1.25, 0.15, 2.12], [0, 0.28, -0.41], trim, 0.07),
    block([1.32, 0.38, 2.02], [0, 0.493, -0.42], enamel, 0.12, 2),
    block([1.34, 0.38, 0.67], [0, 0.495, -1.245], enamel, 0.105, 2),
    block([1.23, 0.14, 1.31], [0, 0.65, -0.346], trim, 0.067, 2),
    block([1.04, 0.14, 1.02], [0, 0.67, -0.38], cushion, 0.065),
    block([0.95, 0.65, 0.215], [0, 1.005, -0.879], trim, 0.105, 2).rotateX(-0.14),
    block([0.75, 0.32, 0.235], [0, 1.304, -0.932], cushion, 0.114, 2).rotateX(-0.1),
    block([0.51, 0.056, 0.04], [0, 1.303, -1.047], trim, 0.019),
    ...sides.flatMap(s => [
      block([0.15, 0.21, 1.15], [s * 0.591, 0.702, -0.338], enamel, 0.07, 2),
      block([0.114, 0.084, 1.126], [s * 0.567, 0.791, -0.342], trim, 0.04),
      block([0.48, 0.48, 1.03], [s * 0.787, 0.523, 0.024], enamel, 0.146, 2),
      block([0.074, 0.255, 0.606], [s * 1.001, 0.521, 0.045], trim, 0.036, 2),
      ...[-0.14, 0, 0.14].map(z => block([0.044, 0.217, 0.056], [s * 1.038, 0.52, z + 0.047], graphite, 0.02).rotateX(-0.44)),
      block([0.35, 0.092, 0.798], [s * 0.823, 0.309, 0.016], cream, 0.045),
    ]))
}

function nose(color: string, lamps: Surface) {
  const enamel = paint(color, 0.28)
  const hood = block([1.16, 0.47, 1.56], [0, 0.605, 0.93], enamel, 0.145, 3).rotateX(0.205)
  const { position, normal } = hood.geometry.attributes
  // Narrow the hood toward the front, transforming its normals with the same slope.
  const n = new THREE.Vector3()
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), scale = 1 - (position.getZ(i) + 0.78) * 0.29
    position.setX(i, x * scale)
    n.fromBufferAttribute(normal, i)
    n.x /= scale
    n.z += 0.29 * x * n.x
    n.normalize()
    normal.setXYZ(i, n.x, n.y, n.z)
  }
  const stripe = block([0.38, 0.438, 1.55], [0, 0.628, 0.952], cream, 0.129, 3).rotateX(0.205)
  return assemble(
    hood, stripe,
    block([0.59, 0.264, 1.09], [0, 0.389, 0.902], enamel, 0.09, 2),
    block([1.67, 0.139, 0.318], [0, 0.302, 1.669], enamel, 0.064, 2).rotateX(0.12),
    block([1.44, 0.09, 0.132], [0, 0.298, 1.791], cream, 0.044),
    ...sides.flatMap(s => {
      const lamp: Spot = [s * 0.478, 0.88, 1.036]
      return [
        block([0.1, 0.263, 0.331], [s * 0.823, 0.357, 1.715], cream, 0.047, 2).rotateX(0.14),
        turned([[0, -0.401], [0.084, -0.358], [0.139, -0.263], [0.169, -0.1], [0.169, 0]], lamp, enamel, 1.48),
        turned([[0.159, -0.045], [0.177, -0.026], [0.174, 0.008], [0.15, 0.03], [0.13, 0.03]], lamp, alloy, 1.48),
        turned([[0.143, 0.021], [0.133, 0.052], [0.09, 0.078], [0, 0.086]], lamp, lamps, 1.48),
      ]
    }))
}

function engine() {
  const dark = paint(COLORS.black, 0.78)
  return assemble(
    block([0.812, 0.334, 0.508], [0, 0.807, -1.308], graphite, 0.088, 2),
    block([0.723, 0.202, 0.442], [0, 0.994, -1.305], trim, 0.062, 2),
    ...[0.937, 0.997, 1.057].map(y => block([0.834, 0.031, 0.537], [0, y, -1.329], alloy, 0.014)),
    ...sides.flatMap(s => {
      const mount: Spot = [s * 0.226, 0.763, -1.501], tilt = -1.319
      return [
        turned([[0.117, 0], [0.121, 0.144], [0.142, 0.19], [0.142, 0.245], [0.13, 0.264],
          [0.106, 0.267], [0.095, 0.254], [0.095, 0.222]], mount, alloy, tilt),
        turned([[0.097, 0.226], [0.087, 0.118], [0, 0.105]], mount, dark, tilt),
      ]
    }))
}

function rearWing(color: string) {
  const enamel = paint(color, 0.28)
  return assemble(
    block([1.815, 0.154, 0.458], [0, 1.29, -1.354], enamel, 0.074, 2).rotateX(0.165),
    block([0.294, 0.163, 0.469], [0, 1.29, -1.354], cream, 0.078, 2).rotateX(0.165),
    ...sides.flatMap(s => [
      block([0.113, 0.691, 0.162], [s * 0.494, 0.949, -1.314], cream, 0.044).rotateX(-0.222),
      block([0.123, 0.356, 0.549], [s * 0.895, 1.301, -1.362], enamel, 0.059, 2).rotateX(0.165),
    ]))
}

function bumper(lamps: Surface) {
  return assemble(
    block([1.346, 0.185, 0.234], [0, 0.343, -1.595], cream, 0.089, 2),
    block([0.693, 0.122, 0.079], [0, 0.533, -1.569], trim, 0.038, 2),
    ...[-0.24, -0.12, 0, 0.12, 0.24].map(x => block([0.042, 0.092, 0.038], [x, 0.533, -1.605], graphite, 0.017).rotateZ(-0.32)),
    ...sides.flatMap(s => [
      turned([[0.148, -0.135], [0.161, -0.025], [0.153, 0.008], [0.12, 0.018]], [s * 0.535, 0.602, -1.61], trim, -Math.PI / 2),
      turned([[0.153, -0.005], [0.155, 0.01], [0.145, 0.026], [0.128, 0.029]], [s * 0.535, 0.602, -1.61], alloy, -Math.PI / 2),
      turned([[0.136, -0.008], [0.132, 0.04], [0.11, 0.079], [0.066, 0.101], [0, 0.11]], [s * 0.535, 0.602, -1.61], lamps, -Math.PI / 2),
    ]))
}
