import { COLORS, paint } from '../../design/art-style/cartoon-kart/api.ts'
import { assemble, block, cream, graphite, sides, trim, type Spot, type Surface } from '../../driving-physics/car/pieces.ts'

/** All parts of the car. They look like a normal car with a roof, but everything is made for racing. */
export const createParts = (color: string, brakeLight: Surface, headLight: Surface, number: number) => ({
  body: body(color, number), nose: nose(color, headLight), engine: hood(color), rearWing: spoiler(color), bumper: bumper(brakeLight),
})

// Which of the seven bars of a digit are there: top, top left, top right, middle, bottom left, bottom right, bottom
const DIGITS: Record<number, number[]> = {
  1: [2, 5], 2: [0, 2, 3, 4, 6], 3: [0, 2, 3, 5, 6], 4: [1, 2, 3, 5], 5: [0, 1, 3, 5, 6], 6: [0, 1, 3, 4, 5, 6], 7: [0, 2, 5], 8: [0, 1, 2, 3, 4, 5, 6], 9: [0, 1, 2, 3, 5, 6],
}
const BARS: [number, number, boolean][] = [[0, 1, true], [-1, 0.5, false], [1, 0.5, false], [0, 0, true], [-1, -0.5, false], [1, -0.5, false], [0, -1, true]]
/** A big digit made of flat bars. put: turns a place on the digit and its size into a place on the car. */
const digit = (number: number, put: (x: number, y: number, wide: number, high: number) => { size: Spot, at: Spot }) =>
  DIGITS[number].map(i => { const [x, y, flat] = BARS[i], { size, at } = put(number === 1 ? 0 : x, y, flat ? 2.5 : 0.55, flat ? 0.3 : 1.1); return block(size, at, trim, 0.008) })

function body(color: string, number: number) {
  const enamel = paint(color, 0.28), inside = paint('#393543', 0.84)
  return assemble(
    block([1.5, 0.16, 3.1], [0, 0.3, 0], trim, 0.06),
    block([1.9, 0.1, 1.5], [0, 0.42, -0.2], inside, 0.04),
    block([1.48, 0.5, 1], [0, 0.6, -1.12], trim, 0.08),
    block([2.2, 0.16, 1.02], [0, 1.03, -1.22], enamel, 0.07, 2),                       // Trunk, over the rear wheels
    block([0.5, 0.17, 1.03], [0, 1.032, -1.222], cream, 0.07, 2),
    block([2.24, 0.62, 0.34], [0, 0.72, -1.56], enamel, 0.1, 2),                       // Tail
    block([1.66, 0.11, 0.98], [0, 1.74, -0.3], enamel, 0.05, 2),                       // Roof
    block([0.9, 0.112, 0.8], [0, 1.747, -0.3], cream, 0.05, 2),
    ...digit(number, (x, y, wide, high) => ({ size: [wide * 0.13, 0.03, high * 0.25], at: [-x * 0.15, 1.806, -0.3 + y * 0.26] })),
    block([1.7, 0.1, 0.16], [0, 1.02, 0.68], trim, 0.04),                                // Dashboard
    ...sides.flatMap(s => [
      block([0.16, 0.66, 1.38], [s * 1.04, 0.68, 0.06], enamel, 0.07, 2),             // Door
      block([0.03, 0.44, 0.74], [s * 1.118, 0.7, 0.04], cream, 0.012),
      ...digit(number, (x, y, wide, high) => ({ size: [0.03, high * 0.15, wide * 0.1], at: [s * 1.132, 0.7 + y * 0.145, 0.04 - s * x * 0.13] })),
      block([0.12, 0.84, 0.13], [s * 0.82, 1.36, 0.42], enamel, 0.04).rotateX(-0.62),    // Posts that hold the roof
      block([0.11, 0.7, 0.12], [s * 0.84, 1.36, -0.24], trim, 0.04),
      block([0.12, 0.8, 0.2], [s * 0.82, 1.36, -0.88], enamel, 0.05).rotateX(0.42),
      block([0.1, 0.13, 0.5], [s * 1.09, 0.33, 0.05], trim, 0.04),
    ]))
}

function nose(color: string, lamps: Surface) {
  const enamel = paint(color, 0.28)
  return assemble(
    block([1.48, 0.46, 1.1], [0, 0.56, 1.1], trim, 0.07),
    block([2.24, 0.56, 0.42], [0, 0.6, 1.66], enamel, 0.13, 2),
    block([1.1, 0.2, 0.06], [0, 0.56, 1.86], trim, 0.03),
    block([1.9, 0.08, 0.16], [0, 0.31, 1.82], cream, 0.035),
    ...sides.flatMap(s => [
      block([0.38, 0.17, 0.06], [s * 0.82, 0.73, 1.865], lamps, 0.03),
      block([0.36, 0.14, 0.84], [s * 0.94, 0.9, 1.1], enamel, 0.06, 2),                 // Over the front wheels
    ]))
}

function hood(color: string) {
  return assemble(
    block([1.66, 0.16, 1.16], [0, 0.93, 1.16], paint(color, 0.28), 0.07, 2).rotateX(0.05),
    block([0.5, 0.17, 1.17], [0, 0.933, 1.16], cream, 0.07, 2).rotateX(0.05),
    block([0.62, 0.12, 0.4], [0, 1.05, 0.98], graphite, 0.05, 2))
}

function spoiler(color: string) {
  return assemble(
    block([2.1, 0.3, 0.07], [0, 1.26, -1.64], paint(color, 0.28), 0.03).rotateX(-0.3),
    block([0.5, 0.302, 0.075], [0, 1.26, -1.64], cream, 0.03).rotateX(-0.3),
    ...sides.map(s => block([0.06, 0.34, 0.26], [s * 1.06, 1.25, -1.6], trim, 0.025)))
}

function bumper(lamps: Surface) {
  return assemble(
    block([2.2, 0.24, 0.2], [0, 0.46, -1.68], cream, 0.09, 2),
    block([0.6, 0.15, 0.05], [0, 0.78, -1.73], paint(COLORS.cream, 0.6), 0.02),
    ...sides.flatMap(s => [
      block([0.5, 0.19, 0.06], [s * 0.76, 0.84, -1.73], lamps, 0.03),
      block([0.16, 0.12, 0.2], [s * 0.5, 0.3, -1.72], graphite, 0.05),
    ]))
}
