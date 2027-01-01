import * as THREE from 'three'
import { createPitLane } from './pit-lane-model.ts'
import type { Track } from './track.ts'

/** A flat strip along the track, from `left` to `right` meters beside the middle. uv is in meters. from and to: points of the track, the whole track if you leave them out. */
export function strip(track: Track, left: number, right: number, height: number, material: THREE.Material, from = 0, to = track.count) {
  const spots: number[] = [], uv: number[] = [], faces: number[] = []
  for (let i = from; i <= to; i++) {
    const k = (i + track.count) % track.count, n = (i - from) * 2
    for (const offset of [left, right]) { spots.push(track.x[k] - track.dz[k] * offset, height, track.z[k] + track.dx[k] * offset); uv.push(offset, i * track.step) }
    if (i < to) faces.push(n, n + 1, n + 2, n + 1, n + 3, n + 2)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  const mesh = new THREE.Mesh(geometry, material)
  mesh.receiveShadow = true
  return mesh
}

function picture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = width; canvas.height = height
  draw(canvas.getContext('2d')!)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.anisotropy = 8
  return texture
}

const NOISE = `
uniform float wet, snow; varying vec3 vSpot;
float dot3(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(dot3(i), dot3(i + vec2(1., 0.)), f.x), mix(dot3(i + vec2(0., 1.)), dot3(i + 1.), f.x), f.y); }
`
/** Asphalt that gets dark, shiny and full of puddles. `wet.value` and `snow.value` go from 0 to 1. */
function asphalt(wet: { value: number }, snow: { value: number }) {
  const material = new THREE.MeshStandardMaterial({ color: '#77747c', roughness: 0.92 })
  material.onBeforeCompile = shader => {
    shader.uniforms.wet = wet; shader.uniforms.snow = snow
    shader.vertexShader = 'varying vec3 vSpot;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpot = (modelMatrix * vec4(position, 1.)).xyz;')
    shader.fragmentShader = NOISE + shader.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float patches = soft(vSpot.xz * .16) * .65 + soft(vSpot.xz * .5) * .35, grain = soft(vSpot.xz * 9.) * .5 + soft(vSpot.xz * 31.) * .5;
        float puddle = smoothstep(1.04 - wet * .62, 1.1 - wet * .62, patches + .22);
        diffuseColor.rgb *= .82 + .3 * patches + .16 * (grain - .5);
        diffuseColor.rgb *= mix(1., .5, smoothstep(0., .45, wet)) * mix(1., .62, puddle);
        float white = smoothstep(.75 - snow * .95, 1.05 - snow * .95, patches) * smoothstep(0., .1, snow);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .85, .92) * (.94 + .1 * grain), white * .92);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(mix(.92, .34, smoothstep(.05, .7, wet)), .04, puddle);
        roughnessFactor = mix(roughnessFactor, .95, white);`)
  }
  return material
}

/** Road, red and cream edges, lines and the start line. */
export function createTrackModel(track: Track) {
  const root = new THREE.Group(), wet = { value: 0 }, snow = { value: 0 }, half = track.halfWidth, { pitLane } = track, ground = asphalt(wet, snow)
  root.add(strip(track, -half, half, 0.02, ground))
  if (pitLane) root.add(createPitLane(track, pitLane, ground))
  const kerb = picture(8, 128, ctx => { ctx.fillStyle = '#f3e6cb'; ctx.fillRect(0, 0, 8, 128); ctx.fillStyle = '#cf2b1b'; ctx.fillRect(0, 0, 8, 64) })
  const kerbs = new THREE.MeshStandardMaterial({ map: kerb, roughness: 0.6 })
  const stripes = Math.round(track.length / 3.2) / track.length
  kerb.repeat.set(1, stripes)
  root.add(strip(track, -half - 1.1, -half, 0.035, kerbs), ...(pitLane ? [[pitLane.entry[1], pitLane.to - 30], [pitLane.to, track.length + pitLane.from]] : [[0, track.length]]).map(([from, to]) => strip(track, half, half + (to < track.length / 2 ? 0.35 : 1.1), 0.035, kerbs, Math.round(from / track.step), Math.round(to / track.step))))
  const line = new THREE.MeshStandardMaterial({ color: '#efe9da', roughness: 0.6 })
  root.add(strip(track, -half + 0.12, -half + 0.32, 0.032, line), strip(track, half - 0.32, half - 0.12, 0.032, line))

  const checks = picture(128, 32, ctx => { for (let x = 0; x < 16; x++) for (let y = 0; y < 4; y++) { ctx.fillStyle = (x + y) % 2 ? '#f7f3e8' : '#1b1b22'; ctx.fillRect(x * 8, y * 8, 8, 8) } })
  const check = new THREE.MeshStandardMaterial({ map: checks, roughness: 0.6 }), start = new THREE.Group()
  const flat = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, 2.6), check)
  flat.rotation.x = -Math.PI / 2; flat.position.y = 0.04; flat.receiveShadow = true
  const red = new THREE.MeshStandardMaterial({ color: '#e02a1c', roughness: 0.4 }), cream = new THREE.MeshStandardMaterial({ color: '#f7ead0', roughness: 0.5 })
  const box = (w: number, h: number, d: number, x: number, y: number, material: THREE.Material) => { const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material); mesh.position.set(x, y, 0); mesh.castShadow = true; return mesh }
  // The right is at negative x here. The gate also goes over the pit lane.
  const right = -(pitLane ? track.wall + 0.5 : half + 2.2), left = half + 2.2, wide = left - right, middle = (left + right) / 2
  start.add(flat, box(0.7, 6.4, 0.7, right, 3.2, cream), box(0.7, 6.4, 0.7, left, 3.2, cream), box(wide + 1.2, 0.35, 1, middle, 7.5, red), box(wide + 1.2, 0.35, 1, middle, 5.75, red), box(wide + 0.7, 1.4, 0.7, middle, 6.62, check))
  // Boxes for the two cars on the grid
  for (const [z, x] of [[-9, -2.8], [-12, 2.8]]) for (const [w, d, dx, dz] of [[2.9, 0.16, 0, 2.8], [0.16, 1.4, 1.4, 2.1], [0.16, 1.4, -1.4, 2.1]]) {
    const mark = new THREE.Mesh(new THREE.PlaneGeometry(w, d), line)
    mark.rotation.x = -Math.PI / 2; mark.position.set(x + dx, 0.034, z + dz); start.add(mark)
  }
  start.position.set(track.x[0], 0, track.z[0])
  start.rotation.y = Math.atan2(track.dx[0], track.dz[0])
  root.add(start)
  return { root, setWetness(wetness: number, snowCover: number) { wet.value = wetness / 100; snow.value = snowCover / 100; kerbs.roughness = 0.6 - wetness * 0.0045; line.roughness = kerbs.roughness } }
}
