import * as THREE from 'three'
import * as math from '../../math/api.ts'
import * as fogs from './fog/api.ts'
import * as rains from './rain/api.ts'
import * as sands from './sand/api.ts'
import * as snows from './snow/api.ts'
import * as timeOfDay from './time-of-day/api.ts'
import * as winds from './wind/api.ts'
import { clouds, type Weather } from './weather.ts'

const color = (hex: string) => new THREE.Color(hex)
const DAY = { top: color('#2f86dd'), low: color('#c4e6ee'), sun: color('#fff0d2'), light: 3.1, sky: color('#cfe6ff'), ground: color('#93a05a'), fill: 1.25 }
const SUNSET = { top: color('#5468b0'), low: color('#ffb27c'), sun: color('#ff9c55'), light: 2.7, sky: color('#e9bfc4'), ground: color('#8a7050'), fill: 0.95 }
const NIGHT = { top: color('#0a1436'), low: color('#2b3c6c'), sun: color('#93abff'), light: 0.75, sky: color('#5f78c4'), ground: color('#2a3450'), fill: 0.62 }
const GRAY = { top: color('#4d5a6b'), low: color('#8c99a5') }, DUST = { top: color('#d9a765'), low: color('#e6b878') }

/** Everything you see above the ground: sky, sun, moon, stars, clouds, fog and rain. */
export function createSky(scene: THREE.Scene, detail: { shadows: number, rain: number }) {
  const uniforms = { top: { value: color('#000') }, low: { value: color('#000') }, sunColor: { value: color('#000') }, sunWay: { value: new THREE.Vector3(0, 1, 0) }, night: { value: 0 }, gray: { value: 0 }, haze: { value: 0 }, thick: { value: 0 }, seconds: { value: 0 } }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1800, 32, 20), new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `
      uniform vec3 top, low, sunColor, sunWay; uniform float night, gray, haze, thick, seconds; varying vec3 way;
      float dots(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(dots(i), dots(i + vec2(1., 0.)), f.x), mix(dots(i + vec2(0., 1.)), dots(i + 1.), f.x), f.y); }
      float puffs(vec2 p) { return soft(p) * .5 + soft(p * 2.1 + 4.) * .28 + soft(p * 4.3 + 9.) * .15 + soft(p * 9.) * .07; }
      void main() {
        vec3 d = normalize(way); float y = max(d.y, 0.);
        vec3 c = mix(low, top, smoothstep(0., .5, y));
        vec2 spot = vec2(atan(d.z, d.x) * 5., d.y * 9.);
        vec2 grid = spot * 14.; vec2 cell = floor(grid);
        if (dots(cell) > .965) c += night * (1. - gray) * smoothstep(.14, .02, length(fract(grid) - .3 - .4 * vec2(dots(cell + 1.), dots(cell + 2.)))) * vec3(1., .95, .8) * smoothstep(.05, .2, y);
        float close = dot(d, sunWay);
        c += sunColor * (1. - gray) * (smoothstep(.9988, .9993, close) * 3. + pow(max(close, 0.), 60.) * .28 * (1. - night * .6));
        vec2 flat2 = d.xz / (y + .16) * 1.15 + seconds * .012; float cloud = puffs(flat2), under = puffs(flat2 * .94);
        float cover = smoothstep(.56 - gray * .2, .63 - gray * .1, cloud) * smoothstep(.06, .16, y);
        vec3 puff = mix(vec3(1.), low, .25) * mix(1.02, .74, smoothstep(-.06, .12, under - cloud + .03)) * mix(vec3(1.), sunColor, .25);
        puff = mix(puff * (1. - night * .84), mix(low, top, .6) * .92, gray);
        c = mix(c, puff, cover * mix(.95, .75, gray));
        c = mix(c, low, haze * smoothstep(.75, .0, y) + (1. - haze) * smoothstep(.05, .0, y));
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb = mix(gl_FragColor.rgb, linearToOutputTexel(vec4(low, 1.)).rgb, thick * (1. - .25 * y));   // Thick fog covers the whole sky, in the color of the fog on the ground
      }`,
  }))
  dome.frustumCulled = false; dome.renderOrder = -1
  const sun = new THREE.DirectionalLight('#fff', 3), fill = new THREE.HemisphereLight('#fff', '#888', 1), fog = new THREE.FogExp2('#fff', 0.001), rain = rains.createRain(detail.rain), snow = snows.createSnow(detail.rain), sand = sands.createSand(detail.rain)
  sun.castShadow = true
  sun.shadow.mapSize.set(detail.shadows, detail.shadows)
  Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 1, far: 260 })
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06; sun.shadow.radius = 3
  scene.add(dome, sun, sun.target, fill, rain.root, snow.root, sand.root)
  scene.fog = fog
  const blend = (into: THREE.Color, name: 'top' | 'low' | 'sun' | 'sky' | 'ground', day: number, low: number) => into.copy(NIGHT[name]).lerp(DAY[name], day).lerp(SUNSET[name], low)
  const way = new THREE.Vector3(), scratch = new THREE.Color()
  let current: Weather | null = null

  /** Returns how dark it is, from 0 to 1, for the lamps. */
  function update(weather: Weather, seconds: number, dt: number) {
    current = weather
    const day = timeOfDay.daylight(weather.hour), low = timeOfDay.sunset(weather.hour) * 0.85, gray = clouds(weather), bright = math.mix(0.16, 1, day)
    blend(uniforms.top.value, 'top', day, low).lerp(scratch.copy(GRAY.top).multiplyScalar(bright), gray * 0.9)
    blend(uniforms.low.value, 'low', day, low).lerp(scratch.copy(GRAY.low).multiplyScalar(bright), gray * 0.9)
    if (weather.climate === 'desert') {
      uniforms.top.value.lerp(scratch.copy(DUST.top).multiplyScalar(bright), math.clamp(weather.fog / 90))
      uniforms.low.value.lerp(scratch.copy(DUST.low).multiplyScalar(bright), math.clamp(0.45 + weather.fog / 60))
    }
    blend(uniforms.sunColor.value, 'sun', day, low)
    const turn = (weather.hour - 5.5) / 15 * Math.PI
    way.set(Math.cos(turn), Math.max(0.24, Math.sin(turn) * 0.95), 0.45).lerp(new THREE.Vector3(-0.45, 0.62, -0.55), math.smoothstep(0.35, 0.05, day)).normalize()
    uniforms.sunWay.value.copy(way)
    uniforms.night.value = 1 - day; uniforms.gray.value = gray; uniforms.seconds.value = seconds
    uniforms.haze.value = math.clamp(weather.fog / 60 + weather.rain / 220)
    sun.color.copy(uniforms.sunColor.value)
    sun.intensity = math.mix(math.mix(NIGHT.light, DAY.light, day), SUNSET.light, low) * (1 - gray * 0.8)
    blend(fill.color, 'sky', day, low); blend(fill.groundColor, 'ground', day, low)
    fill.intensity = math.mix(math.mix(NIGHT.fill, DAY.fill, day), SUNSET.fill, low) * (1 - gray * 0.12)
    fog.color.copy(uniforms.low.value)
    uniforms.thick.value = math.smoothstep(35, 85, weather.fog)
    scene.environmentIntensity = math.mix(0.1, 0.42, day)
    const flow = winds.airflow(weather.wind, weather.windDirection, seconds), light = math.mix(0.4, 1, day)
    rain.update(weather.rain, flow, light, seconds, dt)
    snow.update(rains.snowfall(weather.rain), flow, light, seconds, dt)
    sand.update(weather.climate === 'desert' ? math.clamp(weather.fog / 80) : 0, flow, light, seconds, dt)
    return math.clamp(1 - day + gray * 0.45)
  }
  /** Moves the sky, the shadows, the rain and the snow to one camera. A player with fog lights sees further. */
  function look(eye: THREE.Vector3, focus: THREE.Vector3, velocity: { x: number, z: number }, fogLights: boolean) {
    if (current) fog.density = 1.5 / fogs.visibility(current.fog, current.rain, fogLights)
    dome.position.copy(eye)
    // Whole steps, so the edges of shadows do not shiver
    sun.target.position.set(Math.round(focus.x / 2) * 2, Math.round(focus.y / 2) * 2, Math.round(focus.z / 2) * 2)
    sun.position.copy(sun.target.position).addScaledVector(way, 130)
    sun.target.updateMatrixWorld()
    rain.look(eye, velocity)
    snow.look(eye)
    sand.look(eye)
  }
  return { update, look }
}

/** A simple bright sky that only shows in shiny things, such as paint, chrome and puddles. */
export function createReflections() {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec3 way; void main() { vec3 d = normalize(way); float y = d.y; vec3 c = y < 0. ? mix(vec3(.42, .42, .4), vec3(.16, .17, .17), min(1., -y * 3.)) : mix(vec3(1.5, 1.55, 1.6), vec3(.7, .9, 1.25), smoothstep(0., .8, y)); c += vec3(2.4) * smoothstep(.9, .99, dot(d, normalize(vec3(.4, .8, .45)))); gl_FragColor = vec4(c, 1.); }',
  })
  return new THREE.Scene().add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), material))
}
