import * as THREE from 'three'
import { instanced } from '../particles.ts'

const MOST_FLAKES = 9000

/** Soft flakes that sink slowly, always around the camera. share: how many of them, from 0 to 1. carried: how much the wind takes them along. */
export function createSnow(share: number, { color = '#ffffff', sink = 2.6, carried = 0.5, size = 1 } = {}) {
  const COUNT = Math.round(MOST_FLAKES * share)
  const uniforms = { eye: { value: new THREE.Vector3() }, moved: { value: new THREE.Vector3() }, seconds: { value: 0 }, light: { value: 1 }, color: { value: new THREE.Color(color).convertLinearToSRGB() }, size: { value: size } }
  const root = new THREE.Mesh(instanced(new THREE.PlaneGeometry(1, 1), COUNT), new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec4 seed; uniform vec3 eye, moved; uniform float seconds, size; varying float shade; varying vec2 vUv;
      const vec3 BOX = vec3(40., 20., 40.);
      void main() {
        vec3 drift = vec3(sin(seconds * 1.3 + seed.w * 40.), 0., cos(seconds * 1.1 + seed.w * 30.)) * .35;
        vec3 spot = mod(seed.xyz * BOX + moved * (.7 + .6 * seed.w) + drift - eye, BOX) - BOX * .5 + eye;
        float far = distance(spot, eye);
        shade = smoothstep(1., 3.5, far) * smoothstep(20., 13., far); vUv = uv * 2. - 1.;
        vec4 seen = viewMatrix * vec4(spot, 1.);
        seen.xy += position.xy * (.05 + .07 * seed.w) * size;
        gl_Position = projectionMatrix * seen;
      }`,
    fragmentShader: 'uniform float light; uniform vec3 color; varying float shade; varying vec2 vUv; void main() { gl_FragColor = vec4(color * light, shade * .95 * smoothstep(1., .55, length(vUv))); }',
  }))
  root.frustumCulled = false
  root.renderOrder = 5
  const fall = new THREE.Vector3()
  return {
    root,
    /** strength: from 0, no snow, to 1. */
    update(strength: number, wind: { x: number, z: number }, light: number, seconds: number, dt: number) {
      root.geometry.instanceCount = Math.round(COUNT * strength)
      root.visible = strength > 0
      uniforms.moved.value.addScaledVector(fall.set(wind.x * carried, -sink, wind.z * carried), dt)
      uniforms.seconds.value = seconds
      uniforms.light.value = light
    },
    /** Every player has their own camera, so this runs once for each. */
    look(eye: THREE.Vector3) { uniforms.eye.value.copy(eye) },
  }
}
