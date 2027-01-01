import * as map from '../../../map/api.ts'
import { END, height, way } from '../dunes.ts'
import * as obstacles from '../obstacles.ts'
import { solids } from '../scenery.ts'

/** The way has this many parts, with a checkpoint after each one. */
export const PARTS = 5

export function create(): map.Track {
  const drawn: [number, number][] = []
  for (let x = 0; x <= END + 500; x += 15) drawn.push([x, way(x)])
  for (const x of [END + 700, END, END / 2, 0, -500]) drawn.push([x, -1800])               // Nobody sees this. It only closes the line
  for (let x = -300; x < 0; x += 15) drawn.push([x, way(x)])
  const track = map.build(drawn, { scale: 1, halfWidth: 11, wall: Infinity, smoothing: 30, stands: [], centered: false })
  const finish = track.x.findIndex(x => x >= END) * track.step
  // The smoothing moves the first point a little, and the start line is always at the first point.
  const sand = { ...track, finish, lap: finish / PARTS }, ramps = obstacles.ramps(sand), shortcuts = obstacles.shortcuts(sand)
  return { ...sand, shortcuts, solids: solids({ ...sand, shortcuts }), rocks: obstacles.rocks(sand, shortcuts), ground: (x, z) => height(x, z) + obstacles.rampHeight(ramps, x, z) }
}
