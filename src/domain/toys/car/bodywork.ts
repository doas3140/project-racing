import type { Material } from 'three'
import { block, disc, egg, group, paint, stick } from '../../design/art-style/cartoon-kart/api.ts'

const cream = paint('#fff2cd', 0.32), wood = paint('#e7a65a'), dark = paint('#292338')
const brass = paint('#ffbb26', 0.26, 0.32), sides = [-1, 1]

// A wooden base, clip-on sides and two big trumpet pipes.
export function createParts(color: string, brakeLight: Material, headLight: Material) {
  const enamel = paint(color, 0.24)
  const body = group(
    block([1.23, 0.24, 2.45], [0, 0.32, 0], wood, 0.11),
    block([1.14, 0.36, 1.65], [0, 0.51, 0], enamel, 0.17),
    block([0.89, 0.21, 0.77], [0, 0.64, -0.2], dark),
    block([0.92, 0.81, 0.2], [0, 0.94, -0.55], dark, 0.1),
    ...sides.flatMap(s => [
      block([0.55, 0.51, 0.7], [s * 0.76, 0.5, 0.03], enamel, 0.18),
      disc(0.17, 0.04, [s * 1.03, 0.51, 0.03], cream),
      disc(0.09, 0.05, [s * 1.05, 0.51, 0.03], brass),
    ]))
  const nose = group(
    block([1.15, 0.52, 1], [0, 0.6, 0.92], enamel, 0.24),
    block([0.23, 0.53, 1.01], [0, 0.6, 0.92], cream, 0.11),
    block([1.9, 0.26, 0.28], [0, 0.34, 1.38], wood, 0.13),
    ...sides.map(s => egg([0.16, 0.16, 0.09], [s * 0.34, 0.66, 1.38], headLight)))
  const engine = group(
    block([1.14, 0.48, 0.65], [0, 0.65, -0.94], enamel, 0.16),
    ...sides.flatMap(s => [
      stick([s * 0.32, 0.74, -0.89], [s * 0.38, 0.97, -1.26], 0.17, dark),
      disc(0.245, 0.26, [s * 0.38, 0.97, -1.26], brass).rotateX(Math.PI / 2),
      disc(0.177, 0.03, [s * 0.38, 0.97, -1.4], dark).rotateX(Math.PI / 2),
    ]))
  const rearWing = group(
    ...sides.map(s => stick([s * 0.48, 0.8, -0.73], [s * 0.48, 1.28, -0.78], 0.065, wood)),
    block([1.86, 0.2, 0.38], [0, 1.31, -0.79], enamel, 0.1),
    block([0.29, 0.21, 0.39], [0, 1.31, -0.79], cream, 0.09))
  const bumper = group(
    block([2.07, 0.34, 0.27], [0, 0.42, -1.36], wood, 0.13),
    ...sides.map(s => block([0.41, 0.18, 0.1], [s * 0.69, 0.44, -1.49], brakeLight, 0.05)))
  return { body, nose, engine, rearWing, bumper }
}
