import * as THREE from 'three'
import * as math from '../../../math/api.ts'

const SHELLS = 7, SPARKS = 70, EVERY = 3.4, BURN = 2.2, COLORS = ['#ffd21f', '#ff5a3c', '#5ab4ff', '#7dff8a', '#ff8ad8', '#fff3d6']
// Everything follows from the time, so nothing has to be remembered.
const turn = (shell: number, seconds: number) => seconds / EVERY + shell / SHELLS + math.scatter(shell, 3) * 0.1

/** How many explode between two moments. For the sound. */
export const bangs = (before: number, now: number) => Array.from({ length: SHELLS }, (_, shell) => Math.floor(turn(shell, now)) - Math.floor(turn(shell, before))).reduce((a, b) => a + Math.max(0, b), 0)

/** Fireworks around one place, seen from the front. */
export function createFireworks() {
  const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ toneMapped: false, fog: false }), SHELLS * SPARKS)
  mesh.frustumCulled = false
  const matrix = new THREE.Matrix4(), color = new THREE.Color()
  for (let i = 0; i < SHELLS * SPARKS; i++) mesh.setColorAt(i, color)
  function update(seconds: number) {
    for (let shell = 0; shell < SHELLS; shell++) {
      const now = turn(shell, seconds), round = Math.floor(now), age = (now - round) * EVERY, share = age / BURN, pick = (what: number) => math.scatter(round * 7 + shell, what)
      const x = (pick(1) - 0.5) * 62, y = 15 + pick(2) * 13, z = pick(3) * 14, size = 6 + pick(4) * 5, far = size * (1 - Math.exp(-3.2 * age))
      for (let i = 0; i < SPARKS; i++) {
        const at = shell * SPARKS + i, up = 1 - 2 * (i + 0.5) / SPARKS, flat = Math.sqrt(1 - up * up), around = i * 2.4
        const scale = share > 1 ? 0 : (1 - share ** 2) * (i % 2 && share > 0.5 ? 0.5 + 0.5 * Math.sin(seconds * 40 + i) : 1)
        mesh.setMatrixAt(at, matrix.makeScale(scale, scale, scale).setPosition(x + Math.cos(around) * flat * far, y + up * far - 1.5 * age * age, z + Math.sin(around) * flat * far))
        mesh.setColorAt(at, color.set(COLORS[(Math.floor(pick(5) * COLORS.length) + (i % 3 ? 0 : 1)) % COLORS.length]))
      }
    }
    mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor!.needsUpdate = true
  }
  return { root: mesh, update }
}
