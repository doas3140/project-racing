import assert from 'node:assert/strict'
import test from 'node:test'
import * as THREE from 'three'
import * as cars from '../../../driving-physics/car/api.ts'
import { WRECK_SECONDS } from '../../../driving-physics/car/damage/api.ts'
import { WHEELS } from '../../car/api.ts'
import { COLORS, createField } from './api.ts'

const day = { night: 0, seconds: 5, dt: 0.016 }

test('the whole field shares five draws and only the bodies cast shadows', () => {
  const field = createField(), grid = COLORS.map((_, i) => cars.create(i * 5, 0, 0))
  const meshes = field.root.children as THREE.InstancedMesh[]
  field.update(grid, 0, day)
  assert.equal(new Set(COLORS).size, 10)
  assert.equal(meshes.length, 5)
  assert.equal(meshes.filter(mesh => mesh.castShadow).length, 1)
  assert.ok(meshes[0].castShadow)
  assert.ok(meshes.every(mesh => !mesh.frustumCulled))
  assert.equal(meshes[2].count, 40)
  const matrix = new THREE.Matrix4()
  WHEELS.forEach(([x, z, radius], i) => {
    meshes[2].getMatrixAt(i, matrix)
    assert.ok(new THREE.Vector3().setFromMatrixPosition(matrix).distanceTo(new THREE.Vector3(x, radius, z)) < 1e-6)
  })
  field.update([], 0, day)
  assert.ok(meshes.every(mesh => mesh.count === 0))
})

test('reloading during a wreck or a turn gives the same picture', () => {
  const field = createField(), fresh = createField(), car = cars.create(10, 20, 0.5)
  const meshes = field.root.children as THREE.InstancedMesh[]
  const lights = meshes[4], rgb = new THREE.Color()
  field.update([car], 0, day)
  lights.getColorAt(0, rgb)
  const dim = rgb.r
  const night = { ...day, night: 1 }
  field.update([car], 0, night)
  lights.getColorAt(0, rgb)
  assert.ok(rgb.r > dim)
  lights.getColorAt(1, rgb)
  const tail = rgb.r
  Object.assign(car, { vx: 4, vz: -10, turn: 1, speed: 30, steer: 0.4, wheelTurn: 2, push: -4 })
  const wreck = cars.create(1, 2, 0)
  wreck.wrecked = WRECK_SECONDS - 0.55
  const grid = [Object.freeze(car), Object.freeze(wreck)]
  field.update(grid, 0.01, night)
  fresh.update(grid, 0.01, night)
  lights.getColorAt(1, rgb)
  assert.ok(rgb.r > tail)
  const matrix = new THREE.Matrix4()
  meshes[0].getMatrixAt(0, matrix)
  assert.ok(new THREE.Vector3().setFromMatrixPosition(matrix).distanceTo(new THREE.Vector3(10.04, 0, 19.9)) < 1e-5)
  assert.ok(Math.abs(Math.atan2(matrix.elements[8], matrix.elements[10]) - 0.51) < 1e-6)
  meshes[0].getMatrixAt(1, matrix)
  assert.equal(matrix.elements[13], 4)
  meshes.forEach((mesh, i) => {
    const other = fresh.root.children[i] as THREE.InstancedMesh
    assert.equal(mesh.count, other.count)
    assert.deepEqual(mesh.instanceMatrix.array, other.instanceMatrix.array)
    assert.deepEqual(mesh.instanceColor?.array, other.instanceColor?.array)
  })
})

test('the front wheels steer and the paint comes back after a wreck', () => {
  const field = createField(), car = cars.create(0, 0, 0)
  const [body, , wheels] = field.root.children as THREE.InstancedMesh[]
  const color = new THREE.Color(), matrix = new THREE.Matrix4()
  car.wrecked = 1
  field.update([car], 0, day)
  body.getColorAt(0, color)
  assert.equal(color.getHexString(), '1d1a1c')
  car.wrecked = 0
  car.steer = 1
  car.wheelTurn = 1
  field.update([car], 0, day)
  body.getColorAt(0, color)
  assert.equal('#' + color.getHexString(), COLORS[0])
  WHEELS.forEach(([, , radius], i) => {
    wheels.getMatrixAt(i, matrix)
    assert.ok(Math.abs(Math.atan2(-matrix.elements[2], matrix.elements[0]) - (i < 2 ? -0.42 : 0)) < 1e-6)
    assert.ok(Math.abs(Math.atan2(-matrix.elements[9], matrix.elements[5]) - 0.47 / radius) < 1e-6)
  })
})
