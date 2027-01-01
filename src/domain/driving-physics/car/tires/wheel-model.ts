import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { COLORS, paint } from '../../../design/art-style/cartoon-kart/api.ts'
import type { Tire } from './tires.ts'

/** Every kind of tire has its own color, so you can see what the other player drives on. */
export const TIRE_COLORS: Record<Tire, string> = { dry: COLORS.yellow, wet: '#2f8cf0', snow: '#f4f8fb' }

const compounds = {
  dry:  { rows: 0, depth: 0, fill: 1, gap: 0.047 },
  wet:  { rows: 10, depth: 0.12, fill: 0.76, gap: 0.07 },
  snow: { rows: 12, depth: 0.09, fill: 0.8, gap: 0.06 },
}
const rubber = (tire: Tire) => tire === 'snow' ? '#eef3f6' : COLORS.rubber
const wheels = new Map<string, THREE.Group>()

/** One curved chevron, with a drainage channel down the middle and bevels around each pad. */
function tread(tire: Tire, radius: number, width: number) {
  const { rows, depth, fill, gap } = compounds[tire]
  const angle = Math.PI * fill / rows
  const positions: number[] = [], indices: number[] = []
  const across = [gap, gap, gap + 0.025, 0.32, 0.38, 0.402, 0.402]
  const along = [-angle, -angle, -angle + 0.026, 0, angle - 0.026, angle, angle]
  for (const side of [-1, 1]) {
    const start = positions.length / 3
    along.forEach((a, i) => across.forEach((w, j) => {
      const edge = Math.min(i, j, 6 - i, 6 - j)
      const cut = edge === 0 ? depth + 0.012 : edge === 1 ? 0.023 : 0
      const r = radius * (1 - cut - Math.max(0, w - 0.32) * 0.29)
      const t = a + (w - gap - 0.025) * (tire === 'wet' ? 0.46 : 0.23)
      positions.push(side * w * width, r * Math.cos(t), r * Math.sin(t))
      if (i && j && !((i === 1 || i === 6) && (j === 1 || j === 6))) {
        const b = start + i * 7 + j
        const face = [b - 8, b - 1, b, b - 8, b, b - 7]
        indices.push(...(side > 0 ? face : face.reverse()))
      }
    }))
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const pads = new THREE.InstancedMesh(geometry, paint(tire === 'snow' ? '#dfe7ec' : '#28272e', 0.83), rows)
  for (let i = 0; i < rows; i++) pads.setMatrixAt(i, new THREE.Matrix4().makeRotationX(i * 2 * Math.PI / rows))
  // Rotating the bounds of a single pad would overestimate the rolling radius.
  const extent = new THREE.Vector3(width * 0.402, radius, radius)
  pads.boundingBox = new THREE.Box3(extent.clone().negate(), extent)
  return pads
}

/** Metal points all around a snow tire. */
function spikes(radius: number, width: number) {
  const rows = 16, across = [-0.3, -0.1, 0.1, 0.3], points = new THREE.InstancedMesh(new THREE.ConeGeometry(0.02, 0.07, 6).translate(0, 0.03, 0), paint('#8d97a3', 0.3, 0.7), rows * across.length)
  const matrix = new THREE.Matrix4()
  for (let i = 0; i < rows; i++) across.forEach((x, j) => points.setMatrixAt(i * across.length + j, matrix.makeRotationX((i + (j % 2) / 2) * 2 * Math.PI / rows).multiply(new THREE.Matrix4().makeTranslation(x * width, radius * 0.985, 0))))
  return points
}

type Profile = [number, number][] // radius, distance along axle, in fractions of radius and width

function build(tire: Tire, radius: number, width: number) {
  const wheel = new THREE.Group(), { rows, depth, gap } = compounds[tire]
  const turn = (profile: Profile, segments = 32) =>
    new THREE.LatheGeometry(profile.map(([r, x]) => new THREE.Vector2(r * radius, x * width)), segments).rotateZ(-Math.PI / 2)
  const inset = (profile: Profile, segments: number) => turn(profile, segments).translate(-0.04 * width, 0, 0)
  const pair = (geometry: THREE.BufferGeometry) => [geometry, geometry.clone().rotateY(Math.PI)]
  const add = (material: THREE.Material, ...pieces: THREE.BufferGeometry[]) =>
    wheel.add(new THREE.Mesh(mergeGeometries(pieces), material))

  // Continue the compound color over the shoulder so it reads even straight from behind.
  const crown = 1 - depth, shoulder = Math.min(crown - 0.006, 0.958)
  const wall: Profile = [[0.56, -0.46], [0.61, -0.487], [0.68, -0.5], [0.78, -0.5], [0.84, -0.487]]
  const shoulderBand: Profile = [[0.84, -0.487], [shoulder - 0.022, -0.45], [shoulder, -0.402]]
  const half: Profile = [[shoulder, -0.402], [crown, -0.33], [crown, -gap]]
  add(paint(rubber(tire), 0.87), ...pair(turn(wall.slice(0, 3))), ...pair(turn(wall.slice(3))),
    ...pair(turn(half)))
  add(paint(TIRE_COLORS[tire], 0.48),
    turn([[crown, -gap], [crown, gap]]),
    ...pair(turn([[0.68, -0.5], [0.78, -0.5]])),
    ...pair(turn(shoulderBand)),
    ...pair(inset([[0.215, 0.465], [0.2, 0.509], [0.16, 0.535], [0.09, 0.535]], 16)))

  const rim: Profile = [[0.58, 0.44], [0.6, 0.48], [0.58, 0.516], [0.54, 0.53],
    [0.485, 0.524], [0.45, 0.484], [0.41, 0.473], [0.16, 0.473]]
  add(paint(COLORS.cream, 0.34, 0.14), ...pair(inset(rim, 24)))
  const vents = Array.from({ length: 5 }, (_, i) =>
    inset([[0.087, 0.471], [0.078, 0.481], [0, 0.481]], 10)
      .translate(0, radius * 0.331, 0).rotateX(i * Math.PI * 0.4))
  add(paint(COLORS.dark, 0.55), ...pair(mergeGeometries(vents)))
  add(paint(COLORS.metal, 0.27, 0.65), ...pair(inset([[0.12, 0.52], [0.12, 0.55], [0.1, 0.566], [0, 0.566]], 6)))
  if (rows) wheel.add(tread(tire, radius, width))
  if (tire === 'snow') wheel.add(spikes(radius, width))
  for (const part of wheel.children) part.castShadow = part.receiveShadow = true
  return wheel
}

/** One wheel, standing at its middle. It rolls around x. Clones share their immutable geometry. */
export function createWheel(tire: Tire, radius: number, width: number) {
  const key = `${tire}/${radius}/${width}`
  if (!wheels.has(key)) wheels.set(key, build(tire, radius, width))
  return wheels.get(key)!.clone()
}

