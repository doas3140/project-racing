import * as math from '../../../math/api.ts'

/** How far you can see, in meters. Thick fog hides almost everything. Fog lights let you see four times as far. */
export function visibility(fog: number, rain: number, fogLights = false) {
  const clear = 1500 * (24 / 1500) ** (math.clamp(fog / 100) ** 0.6)
  return 1 / (1 / clear + math.clamp(rain / 100) / 230) * (fogLights ? math.mix(1, 4, math.smoothstep(5, 30, fog)) : 1)
}
