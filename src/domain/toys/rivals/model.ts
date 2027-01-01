import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { LONGER } from '../../driving-physics/car/api.ts'
import { WRECK_SECONDS } from '../../driving-physics/car/damage/api.ts'
import { clamp } from '../../math/api.ts'
import { WHEELS } from '../car/api.ts'
import { COLORS, COUNT, type Rival } from './rivals.ts'

const cream = '#fff2cd', dark = '#292338', wood = '#e7a65a', gold = '#ffbd27', pink = '#ff907b'
const sides = [-1, 1], half = Math.PI / 2

export function createRivals() {
  const root = new THREE.Group(), pose = new THREE.Object3D(), part = new THREE.Object3D()
  const matrix = new THREE.Matrix4(), color = new THREE.Color()
  const plastic = new THREE.MeshStandardMaterial({ roughness: 0.39 })
  const shiny = new THREE.MeshStandardMaterial({ roughness: 0.23, metalness: 0.38 })
  const glow = new THREE.MeshBasicMaterial()
  const batches: THREE.InstancedMesh[] = []

  // One draw for each shape, across all six toys.
  function batch(shape: THREE.BufferGeometry, perKart: number, material: THREE.Material = plastic) {
    const mesh = new THREE.InstancedMesh(shape, material, COUNT * perKart)
    mesh.frustumCulled = false
    mesh.castShadow = mesh.receiveShadow = material === plastic || material === shiny
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    mesh.count = 0
    batches.push(mesh)
    root.add(mesh)
    return (paint: string, x: number, y: number, z: number, w: number, h = w, d = w, rx = 0, ry = 0, rz = 0, light = 1) => {
      part.position.set(x, y, z)
      part.scale.set(w, h, d)
      part.rotation.set(rx, ry, rz, 'YXZ')
      part.updateMatrix()
      mesh.setMatrixAt(mesh.count, matrix.multiplyMatrices(pose.matrix, part.matrix))
      mesh.setColorAt(mesh.count++, color.set(paint).multiplyScalar(light))
    }
  }

  const block = batch(new RoundedBoxGeometry(1, 1, 1, 1, 0.18), 18)
  const ball = batch(new THREE.SphereGeometry(1, 16, 12), 30)
  const rod = batch(new THREE.CylinderGeometry(1, 1, 1, 16), 24)
  const ring = batch(new THREE.TorusGeometry(1, 0.21, 8, 24), 4, shiny)
  const light = batch(new THREE.SphereGeometry(1, 12, 8), 9, glow)
  const bubble = batch(new THREE.SphereGeometry(1, 24, 16), 1,
    new THREE.MeshPhongMaterial({ transparent: true, opacity: 0.32, depthWrite: false, shininess: 90 }))

  function driver(i: number, paint: string, bounce: number) {
    const y = 1.68 + bounce
    ball(paint, 0, 1.06, -0.15, 0.41, 0.5, 0.35)
    for (const s of sides) ball(paint, s * 0.39, 1.1, 0.21, 0.16, 0.15, 0.24)
    if (i === 0) { // Tin robot
      block('#c8e7e7', 0, y, -0.12, 1.09, 0.86, 0.87)
      block(dark, 0, y, 0.31, 0.92, 0.45, 0.09)
      rod(dark, 0, y + 0.52, -0.16, 0.04, 0.26, 0.04)
      ball(pink, 0, y + 0.7, -0.16, 0.12)
      for (const s of sides) {
        ball(paint, s * 0.55, y, -0.12, 0.13, 0.24, 0.23)
        light(paint, s * 0.21, y, 0.37, 0.09, 0.13, 0.05)
      }
      return
    }
    if (i === 1) { // Rubber duck
      ball(paint, 0, y, -0.1, 0.53, 0.51, 0.51)
      ball('#ff8222', 0, y - 0.11, 0.42, 0.34, 0.12, 0.25)
      ball(paint, 0, y + 0.48, -0.18, 0.1, 0.2, 0.11, -0.6)
    } else if (i === 2) { // Teddy
      const fur = '#b76b3d'
      ball(fur, 0, y, -0.1, 0.57, 0.53, 0.49)
      for (const s of sides) {
        ball(fur, s * 0.42, y + 0.37, -0.18, 0.23)
        ball(wood, s * 0.42, y + 0.37, -0.03, 0.15)
      }
      ball(cream, 0, y - 0.12, 0.35, 0.27, 0.19, 0.16)
      ball(dark, 0, y - 0.06, 0.5, 0.1, 0.07, 0.06)
    } else if (i === 3) { // Dinosaur
      ball(paint, 0, y, -0.1, 0.49, 0.51, 0.5)
      for (let j = 0; j < 5; j++) ball('#ff8325', 0, y + 0.49 * Math.cos(j * 0.5), -0.1 - 0.49 * Math.sin(j * 0.5), 0.12, 0.17, 0.14)
      block(paint, 0, y - 0.14, 0.42, 0.86, 0.36, 0.53)
      for (const s of sides) {
        ball(dark, s * 0.23, y - 0.09, 0.68, 0.04)
        block(cream, s * 0.29, y - 0.34, 0.56, 0.1, 0.15, 0.1)
      }
    } else if (i === 4) { // Stacking blocks
      block(wood, 0, y - 0.31, -0.12, 1, 0.26, 0.82, 0, 0.18)
      block(paint, 0, y + 0.08, -0.04, 0.82, 0.55, 0.8)
      block(gold, 0, y + 0.5, -0.08, 0.48, 0.35, 0.48, 0, -0.3)
    } else { // Striped ball
      ball(paint, 0, y, -0.1, 0.56)
      for (const s of sides) ring(cream, 0, y + s * 0.29, -0.1, 0.42, 0.42, 0.29, half)
      ball(gold, 0, y + 0.53, -0.1, 0.15, 0.06, 0.15)
    }
    const face = i === 5 ? 0.42 : 0.36
    for (const s of sides) {
      ball(dark, s * 0.2, y + 0.12, face, 0.071, 0.094, 0.08)
      ball(cream, s * 0.2 - 0.02, y + 0.15, face + 0.07, 0.022)
    }
  }

  function update(rivals: readonly Rival[], rest: number, now: { night: number, seconds: number, dt: number }) {
    for (const mesh of batches) mesh.count = 0
    rivals.forEach(({ car, pocket, racer }, i) => {
      const t = now.seconds + i, paint = COLORS[i]
      const flip = car.wrecked ? clamp((WRECK_SECONDS - car.wrecked) / 1.1) : 0
      pose.position.set(car.x + car.vx * rest, car.y + 4 * Math.sin(flip * Math.PI), car.z + car.vz * rest)
      pose.rotation.set(-car.pitch, car.heading + car.turn * rest, flip * 2 * Math.PI - car.roll, 'YXZ')
      pose.updateMatrix()
      block(wood, 0, 0.32, 0, 1.23, 0.24, 2.45 * LONGER)
      block(paint, 0, 0.54, 0, 2.05, 0.51, 0.86)
      block(dark, 0, 0.95, -0.69, 0.92, 0.8, 0.22)
      block(paint, 0, 0.6, 1.18, 1.15, 0.52, 1.3)
      block(cream, 0, 0.6, 1.18, 0.23, 0.54, 1.32)
      block(paint, 0, 0.65, -1.22, 1.14, 0.48, 0.84)
      block(paint, 0, 1.31, -1.03, 1.86, 0.2, 0.49)
      for (const s of sides) {
        block(wood, 0, 0.38, s * 1.78, 2, 0.3, 0.36)
        rod(wood, s * 0.48, 1, -1, 0.07, 0.6, 0.07)
        rod(gold, s * 0.38, 0.97, -1.62, 0.25, 0.36, 0.25, half)
        rod(dark, s * 0.38, 0.97, -1.81, 0.18, 0.04, 0.18, half)
        light(cream, s * 0.34, 0.66, 1.8, 0.16, 0.16, 0.12, 0, 0, 0, 0.8 + now.night * 3)
        light('#ff3725', s * 0.69, 0.44, -1.96, 0.2, 0.09, 0.06, 0, 0, 0, car.push < -3 ? 3 : 0.6)
        if (pocket.rocket > 0) {
          const length = 0.85 + 0.17 * Math.sin(t * 41 + s)
          light('#ff7a12', s * 0.38, 0.97, -1.8 - length, 0.18, 0.18, length)
          light('#fff36a', s * 0.38, 0.97, -2.22, 0.21, 0.21, 0.49)
        }
      }
      for (const [x, z, r, width] of WHEELS) {
        const steer = z > 0 ? -car.steer * 0.42 : 0, dx = Math.sign(x) * width / 2
        rod(dark, x, r, z, r, width, r, 0, steer, half)
        rod(cream, x + dx * Math.cos(steer), r, z - dx * Math.sin(steer), r * 0.58, 0.04, r * 0.58, 0, steer, half)
        block(paint, x + dx * 1.06 * Math.cos(steer), r, z - dx * 1.06 * Math.sin(steer), 0.05, r * 0.9, 0.13, car.wheelTurn * 0.47 / r, steer)
      }
      driver(i, paint, Math.sin(t * 9) * 0.045)
      const angle = racer.along * 0.14
      rod(gold, 0, 1.69, -1.04, 0.076, 0.64, 0.076)
      rod(gold, 0, 2, -1.04, 0.12, 0.4, 0.12, half)
      for (const s of sides) ring(gold, s * 0.33 * Math.cos(angle), 2 + s * 0.33 * Math.sin(angle), -1.25, 0.3)
      if (pocket.shield > 0) bubble('#70faff', 0, 1.02, 0, 1.96, 1.97, 2.45)
      if (pocket.parachute > 0) {
        const y = 2.38 + Math.sin(t * 6) * 0.1
        for (let j = 0; j < 8; j++) {
          const a = j * Math.PI / 4
          ball(j % 2 ? cream : paint, 0.84 * Math.sin(a), y + 0.84 * Math.cos(a), -4.4, 0.59, 0.59, 0.7)
        }
        ball(cream, 0, y, -4.67, 0.77)
        for (const s of sides) for (const h of sides) {
          const rise = y + h * 0.84 - 0.85
          rod(cream, s * 0.42, 0.85 + rise / 2, -2.95, 0.024, Math.hypot(0.84, rise, 2.9), 0.024,
            -Math.atan2(2.9, rise), 0, -Math.atan2(s * 0.84, Math.hypot(rise, 2.9)))
        }
      }
    })
    for (const mesh of batches) {
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }
  }
  return { root, update }
}
