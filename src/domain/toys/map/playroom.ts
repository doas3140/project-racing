import * as map from '../../map/api.ts'

// Two soft folds in the play mat. The start stays flat.
export function height(_x: number, z: number) {
  const rise = (middle: number) => 1 + Math.cos(Math.min(Math.PI, Math.abs(z - middle) / 17))
  return 1.35 * rise(85) + 1.7 * rise(212)
}

export function create(): map.Track {
  const track = map.build([
    [0, 0], [120, 0], [176, 38], [182, 111], [132, 154], [62, 135],
    [24, 178], [19, 241], [-43, 278], [-126, 258], [-173, 194],
    [-146, 121], [-172, 56], [-121, 0],
  ], { scale: 1.12, halfWidth: 9, wall: 13, smoothing: 640, stands: [], centered: false })
  return { ...track, ground: height, boxesEvery: 210 }
}
