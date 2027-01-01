import * as THREE from 'three'
import { box, colored, join, round, type Batches, type Copy } from '../scenery-parts.ts'

const cream = '#fff0c5', red = '#d9402a', roof = '#41445a', wood = '#975432'

export function barn() {
  const end = new THREE.Shape([new THREE.Vector2(-5, 5.25), new THREE.Vector2(5, 5.25), new THREE.Vector2(0, 8.6)])
  const gable = new THREE.ExtrudeGeometry(end, { depth: 12, bevelEnabled: false })
  const parts = [
    box([10, 5.8, 12], [0, 2.4, 0], red),
    colored(gable.translate(0, 0, -6), '#df4c30'),
    box([0.52, 0.39, 13.63], [0, 8.71, 0], '#57596b', 0.1),
    box([10.25, 0.32, 12.21], [0, 5.2, 0], cream),
    box([5.29, 0.31, 0.34], [0, 4.27, 6.14], cream, 0.045),
    box([1.66, 1.53, 0.18], [0, 6.47, 6.09], cream, 0.05),
    box([1.31, 1.19, 0.16], [0, 6.47, 6.16], '#483242'),
  ]
  for (let i = -1; i <= 1; i++) parts.push(box([1.32, 0.09, 0.14], [0, 6.47 + 0.31 * i, 6.23], wood))
  const pitch = Math.atan(0.66)
  for (const s of [-1, 1]) {
    parts.push(
      box([6.83, 0.42, 13.6], [s * 2.76, 6.97, 0], roof, 0.085, -s * pitch),
      box([6.78, 0.25, 0.12], [s * 2.76, 6.94, 6.81], cream, 0.035, -s * pitch),
      box([0.32, 4.31, 0.34], [s * 2.44, 2, 6.13], cream, 0.035),
      box([2.24, 4.2, 0.19], [s * 1.15, 2, 6.08], '#ac2a24'),
      box([0.14, 4.13, 0.11], [s * 0.105, 2.03, 6.2], cream),
      box([4.32, 0.19, 0.1], [s * 1.2, 2.04, 6.21], cream, 0.022, s * 1.065),
      box([0.16, 0.43, 0.14], [s * 0.35, 2.06, 6.24], roof, 0.05),
    )
    for (const z of [-5.91, 5.91]) parts.push(box([0.32, 5.6, 0.33], [s * 4.9, 2.3, z], cream, 0.03))
    for (const z of [-3.6, 0, 3.6]) {
      parts.push(
        box([0.15, 1.67, 1.84], [s * 5, 3.09, z], cream),
        box([0.12, 1.36, 1.53], [s * 5.07, 3.09, z], '#384759'),
        box([0.08, 1.4, 0.11], [s * 5.14, 3.09, z], cream),
        box([0.08, 0.12, 1.54], [s * 5.15, 3.09, z], cream),
      )
    }
    for (let i = 0; i < 4; i++) parts.push(box([0.085, 5.28, 0.075], [s * (2.91 + 0.5 * i), 2.44, 6.02], '#ea5330'))
  }
  return join(parts)
}

export function windmill(batches: Batches, site: Copy) {
  const body = [
    round(2.07, 3.41, 12.9, [0, 6, 0], cream, 24),
    round(3.43, 3.59, 1.47, [0, 0.42, 0], wood, 24),
    round(2.78, 2.77, 0.48, [0, 12.24, 0], roof, 24),
    round(0.28, 2.79, 3.07, [0, 13.98, 0], red, 24),
    round(0.19, 0.32, 0.58, [0, 15.72, 0], '#ffb431'),
    round(0.44, 0.55, 2.33, [0, 0, 0], roof).rotateX(Math.PI / 2).translate(0, 11.43, 2.97),
  ]
  for (let i = 0; i < 8; i++) {
    const window = join([box([0.98, 1.72, 0.24], [0, 0, 0], red, 0.06), box([0.69, 1.38, 0.18], [0, 0, 0.1], roof, 0.05)])
    window.rotateX(-0.104).translate(0, 6, 2.77)
    body.push(window.rotateY(i * Math.PI / 4))
  }
  const rotor = [
    round(0.97, 0.97, 0.75, [0, 0, 0], red, 24).rotateX(Math.PI / 2),
    round(0.46, 0.56, 0.32, [0, 0, 0], '#ffc535', 20).rotateX(Math.PI / 2).translate(0, 0, 0.47),
  ]
  for (let i = 0; i < 4; i++) {
    const blade = join([
      box([0.32, 7.75, 0.32], [0, 4.06, 0], wood, 0.055),
      box([1.43, 5.23, 0.16], [0.83, 5.21, 0], '#fff6db', 0.05),
      box([1.54, 0.67, 0.22], [0.8, 7.53, 0], red, 0.05),
      box([0.14, 5.28, 0.22], [1.56, 5.21, 0], wood),
    ])
    rotor.push(blade.rotateZ(i * Math.PI / 2 + 0.55))
  }
  batches.add('Windmill', join([...body, join(rotor).translate(0, 11.43, 3.84)]), [site], 1, true)
}

export function bale() {
  const end = [[0, 0.78], [0.26, 0.8], [0.36, 0.77], [0.55, 0.8], [0.71, 0.78], [0.8, 0.74], [0.84, 0.65]]
  const points = [...end.map(([r, y]) => new THREE.Vector2(r, -y)), ...end.reverse().map(([r, y]) => new THREE.Vector2(r, y))]
  const straw = colored(new THREE.LatheGeometry(points, 16), '#f2ac33')
  const { position, color } = straw.attributes
  for (let i = 0; i < position.count; i++) {
    const r = Math.hypot(position.getX(i), position.getZ(i))
    if (r < 0.75) color.setXYZ(i, 1, r > 0.31 && r < 0.43 ? 0.31 : 0.62, 0.064)
  }
  const bands = [-0.48, 0.48].map(y => round(0.854, 0.854, 0.092, [0, y, 0], '#a6632c', 16))
  return join([straw, ...bands]).rotateX(Math.PI / 2).translate(0, 0.8, 0)
}
