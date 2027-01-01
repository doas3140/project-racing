import * as snows from '../snow/api.ts'

/** Sand that the wind blows through the air. It looks like small, yellow, fast snow. */
export const createSand = (share: number) => snows.createSnow(share * 0.8, { color: '#dba65a', sink: 0.5, carried: 1.9, size: 0.6 })
