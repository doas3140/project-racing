import * as THREE from 'three'
import * as style from '../design/art-style/cartoon-kart/api.ts'
import { strip } from './track-model.ts'
import { placeAt, type PitLane, type Track } from './track.ts'

const WHITE = '#efe9da'

function words(draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = 512; canvas.height = 256
  draw(canvas.getContext('2d')!)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/** The asphalt of the pit lane, a box in the color of each player, and a sign at the entry. */
export function createPitLane(track: Track, pit: PitLane, asphalt: THREE.Material) {
  const root = new THREE.Group(), point = (meters: number) => Math.round(meters / track.step), edge = track.wall - 0.1
  const line = new THREE.MeshStandardMaterial({ color: WHITE, roughness: 0.6 })
  root.add(strip(track, track.halfWidth, edge, 0.018, asphalt, point(pit.from), point(pit.to)))
  root.add(strip(track, edge - 0.25, edge - 0.05, 0.03, line, point(pit.from), point(pit.to)))

  // Local z goes along the road, and the right is at negative x
  function put(meters: number, offset: number) {
    const { x, z, heading } = placeAt(track, meters, offset), group = new THREE.Group()
    group.position.set(x, 0, z); group.rotation.y = heading
    root.add(group)
    return group
  }
  const add = (group: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) => { const mesh = new THREE.Mesh(geometry, material); mesh.position.set(x, y, z); mesh.receiveShadow = true; group.add(mesh); return mesh }
  const colors = [style.COLORS.red, style.COLORS.blue]
  pit.boxes.forEach((meters, player) => {
    const group = put(meters, pit.box), paint = new THREE.MeshStandardMaterial({ color: colors[player] ?? '#8d97a3', roughness: 0.6 })
    add(group, new THREE.BoxGeometry(2.6, 0.02, 6.4), line, 0, 0.022, 0)
    add(group, new THREE.BoxGeometry(2.2, 0.03, 6), paint, 0, 0.024, 0)
    add(group, new THREE.BoxGeometry(0.2, 1.1, 6.4), paint, -(track.wall + 0.2 - pit.box), 1.75, 0).castShadow = true          // A board on the fence
  })

  const sign = put(pit.from + 6, track.wall + 0.3), cream = new THREE.MeshStandardMaterial({ color: '#f7ead0', roughness: 0.5 })
  const text = words(ctx => {
    ctx.fillStyle = style.COLORS.blue; ctx.fillRect(0, 0, 512, 256); ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.strokeRect(14, 14, 484, 228)
    ctx.fillStyle = '#fff'; ctx.font = '700 170px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PIT', 205, 138)
    ctx.beginPath(); ctx.moveTo(420, 205); ctx.lineTo(375, 140); ctx.lineTo(402, 140); ctx.lineTo(402, 60); ctx.lineTo(438, 60); ctx.lineTo(438, 140); ctx.lineTo(465, 140); ctx.fill()
  })
  add(sign, new THREE.BoxGeometry(0.35, 6.4, 0.35), cream, 0, 3.2, 0).castShadow = true
  const board = add(sign, new THREE.BoxGeometry(4.6, 2.3, 0.2), cream, 2.6, 5.4, 0)
  board.castShadow = true
  add(sign, new THREE.PlaneGeometry(4.5, 2.2), new THREE.MeshStandardMaterial({ map: text, roughness: 0.6, emissive: '#ffffff', emissiveMap: text, emissiveIntensity: 0.35 }), 2.6, 5.4, -0.12).rotation.y = Math.PI
  return root
}
