import * as THREE from 'three'
import * as style from '../../../design/art-style/cartoon-kart/api.ts'
import type { State } from '../../../game/state.ts'
import type * as map from '../../../map/api.ts'
import { OIL_SECONDS, PARACHUTE_SECONDS, spots } from '../items.ts'

const MOST_OILS = 24
/** A parachute hangs right in front of the camera of the car that it holds back. So each one has its own layer, and only the camera of the other player sees it. */
export const seeOtherParachute = (camera: THREE.Camera, player: number) => camera.layers.enable(2 - player)
type Shown = { x: number, y: number, z: number, heading: number }

function boxFace() {
  const canvas = document.createElement('canvas'), pen = canvas.getContext('2d')!
  canvas.width = canvas.height = 128
  pen.fillStyle = '#ffc31f'; pen.fillRect(0, 0, 128, 128)
  pen.strokeStyle = '#1f2740'; pen.lineWidth = 12; pen.strokeRect(6, 6, 116, 116)
  pen.font = '900 100px Trebuchet MS, sans-serif'; pen.textAlign = 'center'; pen.textBaseline = 'middle'
  pen.lineJoin = 'round'; pen.lineWidth = 16; pen.strokeText('?', 64, 70); pen.fillStyle = '#ffffff'; pen.fillText('?', 64, 70)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

// Opens behind a car, in red and white stripes, with lines to the bumper.
function parachute() {
  const stripes = Array.from({ length: 12 }, (_, i) => new THREE.Mesh(new THREE.SphereGeometry(1.7, 5, 10, i * Math.PI / 6, Math.PI / 6, 0, Math.PI * 0.45).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: i % 2 ? '#fff3d6' : '#e02a1c', roughness: 0.7, side: THREE.DoubleSide })))
  const canopy = style.group(...stripes), ends = Array.from({ length: 12 }, (_, i) => [Math.cos(i * Math.PI / 6) * 1.68, Math.sin(i * Math.PI / 6) * 1.68, -0.27])
  canopy.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ends.flatMap(([x, y, z]) => [new THREE.Vector3(x, y, z), new THREE.Vector3(0, -1, 4)])), new THREE.LineBasicMaterial({ color: '#1f2740' })))
  canopy.position.set(0, 1.8, -6.4)
  return style.group(canopy)
}

/** Surprise boxes, oil on the road, and what rockets, shields and parachutes look like. */
export function createItems(track: map.Track) {
  const places = spots(track), face = boxFace()
  const boxes = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), new THREE.MeshStandardMaterial({ map: face, roughness: 0.4, emissive: '#ffffff', emissiveMap: face, emissiveIntensity: 0.25 }), places.length)
  const oils = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.5, 28).translate(0, -0.22, 0), new THREE.MeshBasicMaterial({ color: '#15101d' }), MOST_OILS * 3)
  boxes.castShadow = true; boxes.frustumCulled = oils.frustumCulled = false
  const bubbles = [0, 1].map(() => new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshStandardMaterial({ color: '#7fd4ff', emissive: '#3aa9ff', emissiveIntensity: 0.5, transparent: true, opacity: 0.28, roughness: 0.1, depthWrite: false })))
  const flames = [0, 1].map(() => style.group(...[-0.45, 0.45].flatMap(x => ([['#ff6a10', 0.2, 1.5, 0.6], ['#ffd640', 0.13, 1, 0.85], ['#fffbe0', 0.07, 0.55, 1]] as const).map(([color, wide, long, solid]) => {
    const flame = new THREE.Mesh(new THREE.ConeGeometry(wide, long, 14).rotateX(-Math.PI / 2).translate(x, 0.62, -2.35 - long / 2), new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true, opacity: solid, depthWrite: false }))
    return flame
  }))))
  const parachutes = [0, 1].map(player => { const model = parachute(); model.traverse(part => part.layers.set(player + 1)); return model })
  const root = style.group(boxes, oils, ...bubbles, ...flames, ...parachutes)
  const matrix = new THREE.Matrix4(), turn = new THREE.Quaternion(), way = new THREE.Euler(), at = new THREE.Vector3(), size = new THREE.Vector3()
  function update({ items, players }: State, shown: Shown[], seconds: number) {
    places.forEach(({ x, y, z }, i) => {
      const taken = items.taken[i] ?? 0, scale = taken > 0.4 ? 0 : 1 - taken / 0.4
      boxes.setMatrixAt(i, matrix.compose(at.set(x, y + 1.35 + Math.sin(seconds * 2.2 + i) * 0.15, z), turn.setFromEuler(way.set(0.35, seconds * 1.5 + i, 0.2)), size.setScalar(scale)))
    })
    boxes.instanceMatrix.needsUpdate = true
    for (let i = 0; i < MOST_OILS; i++) for (let k = 0; k < 3; k++) {
      // Three round spots together look like one puddle
      const oil = items.oils[i], grow = oil ? Math.min(1, (OIL_SECONDS - oil.left) * 4, oil.left * 2.5) * [2.3, 1.5, 1.3][k] : 0
      oils.setMatrixAt(i * 3 + k, matrix.compose(at.set((oil?.x ?? 0) + [0, 1.3, -1.1][k] * Math.min(1, grow), (oil?.y ?? 0) + 0.05 + k * 0.012, (oil?.z ?? 0) + [0, 0.8, 1.2][k] * Math.min(1, grow)), turn.identity(), size.set(grow, 1, grow)))
    }
    oils.instanceMatrix.needsUpdate = true
    players.forEach(({ pocket, car }, i) => {
      const { x, y, z, heading } = shown[i], big = car.kind === 'truck' ? 1.35 : 1
      const ending = pocket.shield < 1.5 && Math.sin(seconds * 22) < 0
      bubbles[i].visible = pocket.shield > 0 && !ending && car.wrecked === 0
      bubbles[i].position.set(x, y + 0.9 * big, z); bubbles[i].scale.set(2.1 * big, 1.9 * big, 3.1 * big); bubbles[i].rotation.y = heading
      const open = Math.min(1, (PARACHUTE_SECONDS - pocket.parachute) * 5, pocket.parachute * 5)
      parachutes[i].visible = pocket.parachute > 0 && car.wrecked === 0
      parachutes[i].position.set(x, y, z); parachutes[i].rotation.set(0, heading + Math.sin(seconds * 9) * 0.05, 0); parachutes[i].scale.setScalar(Math.max(0.05, open))
      flames[i].visible = pocket.rocket > 0 && car.wrecked === 0
      flames[i].position.set(x, y, z); flames[i].rotation.set(-car.pitch, heading, 0, 'YXZ'); flames[i].scale.set(big, big, big * (0.8 + 0.3 * Math.sin(seconds * 47)) )
    })
  }
  return { root, update }
}
