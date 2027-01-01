import * as THREE from 'three'
import { instanced } from '../particles.ts'
import { snowfall } from './rain.ts'

const MOST_DROPS = 7000, MOST_RINGS = 700

/** Falling drops and rings on the ground, always around the camera. share: how many of them, from 0 to 1. */
export function createRain(share: number) {
  const DROPS = Math.round(MOST_DROPS * share), RINGS = Math.round(MOST_RINGS * share)
  const uniforms = { eye: { value: new THREE.Vector3() }, moved: { value: new THREE.Vector3() }, streak: { value: new THREE.Vector3() }, seconds: { value: 0 }, light: { value: 1 } }
  const shared = { uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide }
  const drops = new THREE.Mesh(instanced(new THREE.PlaneGeometry(1, 1), DROPS), new THREE.ShaderMaterial({
    ...shared,
    vertexShader: `
      attribute vec4 seed; uniform vec3 eye, moved, streak; varying float shade; varying vec2 vUv;
      const vec3 BOX = vec3(44., 22., 44.);
      void main() {
        vec3 spot = mod(seed.xyz * BOX + moved * (.85 + .3 * seed.w) - eye, BOX) - BOX * .5 + eye;
        vec3 along = streak * (.75 + .5 * seed.w), side = normalize(cross(along, spot - eye));
        float far = distance(spot, eye);
        spot += along * position.y + side * position.x * (.022 + .0021 * far);
        shade = smoothstep(.8, 3., far) * smoothstep(24., 12., far); vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * vec4(spot, 1.);
      }`,
    fragmentShader: 'uniform float light; varying float shade; varying vec2 vUv; void main() { gl_FragColor = vec4(vec3(.86, .93, 1.) * light, shade * .8 * smoothstep(0., .3, vUv.y)); }',
  }))
  const rings = new THREE.Mesh(instanced(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), RINGS), new THREE.ShaderMaterial({
    ...shared,
    vertexShader: `
      attribute vec4 seed; uniform vec3 eye; uniform float seconds; varying float age; varying vec2 vUv;
      void main() {
        float life = seconds * (1.6 + seed.w) + seed.z * 9., turn = floor(life); age = fract(life);
        vec2 jump = fract(seed.xy + turn * vec2(.618, .381)), place = mod(jump * 40. - eye.xz, 40.) - 20. + eye.xz;
        vUv = uv * 2. - 1.;
        gl_Position = projectionMatrix * viewMatrix * vec4(place.x + position.x * (.15 + age * .55), .07, place.y + position.z * (.15 + age * .55), 1.);
      }`,
    fragmentShader: 'uniform float light; varying float age; varying vec2 vUv; void main() { float r = length(vUv); gl_FragColor = vec4(vec3(.86, .93, 1.) * light, smoothstep(.62, .8, r) * smoothstep(1., .86, r) * (1. - age) * .55); }',
  }))
  drops.frustumCulled = rings.frustumCulled = false
  drops.renderOrder = 5; rings.renderOrder = 4
  const fall = new THREE.Vector3()
  return {
    root: new THREE.Group().add(drops, rings),
    update(rain: number, wind: { x: number, z: number }, light: number, seconds: number, dt: number) {
      const strength = Math.max(0, rain - 4) / 96 * (1 - snowfall(rain))
      drops.geometry.instanceCount = Math.round(DROPS * strength)
      rings.geometry.instanceCount = Math.round(RINGS * strength)
      fall.set(wind.x * 0.7, -17, wind.z * 0.7)
      uniforms.moved.value.addScaledVector(fall, dt)
      uniforms.seconds.value = seconds
      uniforms.light.value = light
    },
    /** Every player has their own camera, so this runs once for each. Fast cars see longer, slanted drops. */
    look(eye: THREE.Vector3, velocity: { x: number, z: number }) {
      uniforms.eye.value.copy(eye)
      uniforms.streak.value.set(fall.x - velocity.x * 0.35, fall.y, fall.z - velocity.z * 0.35).multiplyScalar(0.044)
    },
  }
}
