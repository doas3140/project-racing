import * as THREE from 'three'
import { scatter } from '../../math/api.ts'
import { box, colored, join, round, type Batches, type Copy } from '../scenery-parts.ts'

const cream = '#fff4d2', wood = '#975334'
const colors = ['#ef4930', '#239df2', '#ffbc19', '#54c482', '#ee6391', '#9865e5'].map(c => new THREE.Color(c))

function seats() {
  const parts = [
    box([16.48, 0.19, 0.25], [0, 1.09, 2.66], cream, 0.04),
    box([16.48, 0.28, 0.26], [0, 4.88, 2.49], wood, 0.04),
  ]
  for (let row = 0; row < 3; row++) {
    const top = 1.2 + row * 0.82, z = 1.7 - 1.7 * row
    parts.push(
      box([16, top + 0.3, 1.7], [0, top / 2 - 0.29, z], wood),
      box([16.17, 0.18, 1.71], [0, top - 0.09, z + 0.03], '#e7aa5d', 0.035),
    )
  }
  for (const x of [-7.93, 7.93]) for (const z of [-2.49, 2.49]) {
    parts.push(box([0.31, 5.66, 0.31], [x, 2.44, z], '#bf793e', 0.05))
  }
  for (let i = 0; i < 13; i++) {
    const x = (i - 6) * 1.31, shade = i % 2 ? cream : '#ed3c28'
    parts.push(
      box([1.31, 0.3, 6.24], [x, 5.23, 0], shade, 0.045),
      box([1.307, 0.54, 0.24], [x, 4.95, 3.03], shade, 0.11),
    )
  }
  return join(parts)
}

function pennant() {
  const flag = new THREE.BoxGeometry(2.42, 1.38, 0.075, 12, 2)
  const p = flag.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + 1.21, y = p.getY(i)
    p.setXYZ(i, x, 5.36 + y * (1 - 0.19 * x) + 0.1 * Math.sin(2.8 * x), p.getZ(i) + 0.2 * Math.sin(3.2 * x))
  }
  flag.computeVertexNormals()
  return join([colored(flag, '#ffffff'), round(0.135, 0.135, 0.21, [0, 6.12, 0], '#ffffff')])
}

export function crowd(batches: Batches, stands: Copy[], flags: Copy[], share: number) {
  const fans: Copy[] = []
  stands.forEach((stand, index) => {
    const cos = Math.cos(stand.angle), sin = Math.sin(stand.angle)
    for (let row = 0; row < 3; row++) for (let i = -6; i <= 6; i++) {
      const seed = i + row * 16 + index * 64
      if (scatter(seed, 9) > 0.91 * share) continue
      const u = 1.16 * i, v = 1.7 - 1.7 * row
      fans.push({
        x: stand.x + u * cos + v * sin, z: stand.z - u * sin + v * cos, y: stand.y + 1.2 + 0.82 * row,
        angle: stand.angle + 0.56 * (scatter(seed, 4) - 0.5), along: stand.along,
        tint: colors[Math.floor(scatter(seed, 7) * colors.length)], scale: [1, 0.83 + scatter(seed, 5) * 0.32, 1],
      })
    }
  })
  const hats = join([
    box([0.68, 0.78, 0.62], [0, 0.36, 0], '#ffffff', 0.18),
    box([0.83, 0.34, 0.76], [0, 1.34, 0], '#ffffff', 0.16),
    round(0.33, 0.33, 0.09, [0, 1.23, 0.66], '#ffffff').scale(1, 1, 0.55),
    round(0.097, 0.13, 0.66, [0, 0, 0], '#ffffff', 8).rotateZ(-0.37).translate(0.39, 0.63, 0),
  ])
  const faces = join([
    box([0.79, 0.71, 0.72], [0, 0.94, 0], cream, 0.23),
    colored(new THREE.SphereGeometry(0.134, 7, 5).translate(0.498, 0.94, 0), cream),
    ...[-1, 1].map(s => box([0.084, 0.16, 0.05], [s * 0.154, 0.97, 0.362], '#382738')),
  ])
  batches.add('Grandstands', seats(), stands, 1, true)
  batches.add('Fans', hats, fans, 1, false)
  batches.add('Faces', faces, fans.map(({ tint: _, ...fan }) => fan), 1, false)
  batches.add('Flagstaffs', round(0.058, 0.089, 6.36, [0, 2.89, 0], wood), flags, 1, true)
  batches.add('Pennants', pennant(), flags.map((p, i) => ({ ...p, tint: colors[i % 4] })), 1, true)
}
