import * as THREE from 'three'
import * as style from '../../design/art-style/cartoon-kart/api.ts'
import * as drivers from '../../driver/api.ts'
import type { State } from '../../game/state.ts'
import * as map from '../../map/api.ts'
import * as fireworks from './fireworks/api.ts'
import { top } from './result.ts'

/** Meters after the start line. */
const ALONG = 16, HIGH = 1.7, LOW = 0.85, SIDE = 1.05

function cup() {
  const gold = style.paint('#ffc62b', 0.22, 0.85), dark = style.paint(style.COLORS.dark, 0.5)
  const bowl = new THREE.Mesh(new THREE.LatheGeometry([[0.02, 0], [0.24, 0], [0.24, 0.05], [0.06, 0.12], [0.05, 0.3], [0.2, 0.4], [0.31, 0.62], [0.33, 0.9], [0.29, 0.9], [0.27, 0.64], [0.02, 0.45]].map(([x, y]) => new THREE.Vector2(x, y)), 28), gold)
  const handles = [-1, 1].map(side => { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 10, 20), gold); ring.position.set(side * 0.38, 0.68, 0); return ring })
  return style.group(style.block([0.52, 0.16, 0.52], [0, -0.08, 0], dark), bowl, ...handles)
}

/** Both animals on a podium on the road, with a cup for the winner. colors: of player 1 and 2. */
export function createPodium(track: map.Track, colors: string[]) {
  const at = map.placeAt(track, ALONG), ground = track.ground?.(at.x, at.z) ?? 0, cream = style.paint(style.COLORS.cream, 0.6), yellow = style.paint(style.COLORS.yellow, 0.5), dark = style.paint(style.COLORS.navy, 0.6)
  const first = style.group(style.block([1.9, HIGH, 1.7], [0, HIGH / 2, 0], cream, 0.1), style.block([2, 0.16, 1.8], [0, HIGH - 0.05, 0], yellow, 0.06), style.block([0.16, 0.8, 0.06], [0, 0.8, 0.86], dark, 0.02))
  const second = style.group(style.block([1.9, LOW, 1.7], [0, LOW / 2, 0], cream, 0.1), style.block([2, 0.14, 1.8], [0, LOW - 0.05, 0], style.paint('#c3c8d0', 0.3, 0.5), 0.06), ...[-0.13, 0.13].map(x => style.block([0.13, 0.5, 0.06], [x, 0.4, 0.86], dark, 0.02)))
  first.position.x = -SIDE; second.position.x = SIDE
  const prize = cup(), sky = fireworks.createFireworks(), root = style.group(first, second, prize, sky.root)
  sky.root.position.z = -62
  root.position.set(at.x, ground, at.z)
  root.rotation.y = at.heading
  const people = [0, 1].map(player => ({ driver: null as drivers.Driver | null, animal: null as drivers.Model | null, seat: style.group(style.block([1.05, 0.16, 1.05], [0, 0.08, 0], style.paint(colors[player], 0.5), 0.05)) }))
  root.add(...people.map(({ seat }) => seat))

  function update(state: State, seconds: number, dt: number) {
    const { player: winner, final } = top(state)
    people.forEach((person, player) => {
      const { driver } = state.players[player], won = player === winner
      if (person.driver !== driver) {
        if (person.animal) person.seat.remove(person.animal.root)
        person.driver = driver
        person.animal = drivers.createModel(driver)
        person.animal.root.position.y = 0.16
        person.seat.add(person.animal.root)
      }
      // The winner jumps and dances. The other one looks up at the winner.
      person.seat.position.set(won ? -SIDE : SIDE, (won ? HIGH : LOW) + (won ? Math.abs(Math.sin(seconds * 5)) * 0.35 : 0), 0)
      person.seat.rotation.y = won ? Math.sin(seconds * 2.5) * 0.5 : -0.25
      person.animal!.animate({ steer: won ? Math.sin(seconds * 10) : 0, look: won ? null : -0.7 + Math.sin(seconds) * 0.2, air: 9, side: 2, seconds, dt })
    })
    const size = final ? 1.5 : 0.85
    prize.scale.setScalar(size)
    prize.position.set(-SIDE, HIGH + 2.35 + Math.sin(seconds * 2) * 0.08, 0)
    prize.rotation.y = seconds * 1.4
    sky.update(seconds)
  }
  /** The podium stands on the left of the picture, so there is room for the results on the right. */
  function look(camera: THREE.PerspectiveCamera, focus: THREE.Vector3, seconds: number) {
    const from = map.placeAt(track, ALONG + 11.5, Math.sin(seconds * 0.25) * 1.2), to = map.placeAt(track, ALONG, -2.9)
    camera.position.set(from.x, ground + 3, from.z)
    camera.lookAt(to.x, ground + 3.1, to.z)
    camera.fov = 42
    focus.set(at.x, ground, at.z)
  }
  return { root, update, look }
}
