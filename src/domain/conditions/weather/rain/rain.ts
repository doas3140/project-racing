import * as math from '../../../math/api.ts'

/** The heaviest rain falls as snow. From 0, only rain, to 1, only snow. */
export const snowfall = (rain: number) => math.smoothstep(86, 93, rain)
