import * as THREE from 'three'
import * as map from '../api.ts'
import { batches, type Copy, type Site } from '../scenery-parts.ts'
import { meadow } from './meadow.ts'
import { grove } from './grove.ts'
import { fence, streetlights } from './roadside.ts'
import { bale, barn, windmill } from './farm.ts'
import { crowd } from './grandstand.ts'

/** Painted farmland around the simple region. Local +Z faces the road. nature: how detailed the hills are and how many trees and fans to show, from 0 to 1. */
export function createScenery(track: map.Track, nature: number) {
  const root = new THREE.Group(), group = batches(root, track.length)
  function sites(layout: readonly (readonly number[])[], clearance: number) {
    const result: Site[] = [], wider = track.wall - 12                                 // The layout was made for a fence at 12 meters
    for (const [along, from, yaw = 0] of layout) {
      const offset = from + Math.sign(from) * wider
      const { x, z, heading } = map.placeAt(track, along, offset)
      if (map.distanceTo(track, x, z) > track.wall + clearance) {
        result.push({ x, z, along, angle: heading + Math.sign(offset) * Math.PI / 2 + yaw })
      }
    }
    return result
  }

  const barns = sites([[166, -35, -0.47], [710, -35, -0.55], [1480, -35, -0.32]], 10)
  const mill = sites([[283, -41, -0.78]], 10)
  const { field, ground } = meadow(track, [...barns, ...mill], group.matte, nature)
  const place = (p: Site): Copy => ({ ...p, y: ground(p.x, p.z) })
  root.add(field)
  group.add('Barns', barn(), barns.map(place), 3, true)
  if (mill.length) windmill(group, place(mill[0]))

  const { lamps, setDarkness } = streetlights(track, group)
  fence(track, group, lamps)
  const stands = sites(track.stands, 4)
  const flags = sites([-49, -10, 4, 33, 72, 97, 124, 188, 213].flatMap(a => [[a, -14.5], [a, 14.5, Math.PI]]), 2)
  crowd(group, stands.map(place), flags.map(place), nature)

  const hay = sites([[-20, 15], [37, -15], [84, 15], [115, -15], [153, -16], [205, 15],
    [645, -16], [777, -15], [1456, -16], [1540, 15], [1825, -16]], 2.4)
  const rolls: Copy[] = []
  for (const site of hay) {
    for (const dx of [-0.86, 0.86]) {
      rolls.push(place({ ...site, x: site.x + dx * Math.cos(site.angle), z: site.z - dx * Math.sin(site.angle) }))
    }
    rolls.push({ ...site, y: ground(site.x, site.z) + 1.42 })
  }
  group.add('Hay', bale(), rolls, 4, true)

  // Leave a window through the trees on the approach to each landmark.
  const views = [...barns, ...mill].flatMap(site => {
    const eye = map.placeAt(track, site.along - 90)
    return [0.2, 0.4, 0.6].map(t => ({
      ...site, x: site.x + t * (eye.x - site.x), z: site.z + t * (eye.z - site.z),
    }))
  })
  grove(track, group, ground, [...barns, ...mill, ...views, ...stands, ...hay, ...flags], nature)
  return { root, setDarkness, setSnow(snow: number) { group.snow.value = snow / 100 } }
}
