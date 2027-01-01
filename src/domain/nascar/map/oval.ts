import * as map from '../../map/api.ts'

// An oval: two long straights and two half circles. You drive to the left, like in real stock car races.
const STRAIGHT = 280, RADIUS = 150, CORNER = 12
const half = (side: number) => Array.from({ length: CORNER + 1 }, (_, i): [number, number] => {
  const turn = i / CORNER * Math.PI
  return [side * (STRAIGHT + RADIUS * Math.sin(turn)), side * RADIUS * Math.cos(turn) - RADIUS]
})
const DRAWN = [[0, 0], ...half(1), ...half(-1)] as [number, number][]
// A long row of grandstands on the outside, next to the start
const STANDS = [-110, -91, -72, -53, -34, 16, 35, 54, 73, 92].map(along => [along, 17.5] as const)

export const create = () => map.build(DRAWN, { scale: 1, halfWidth: 11, wall: 15, smoothing: 900, stands: STANDS })
