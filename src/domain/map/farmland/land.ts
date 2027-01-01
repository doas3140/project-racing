import * as THREE from 'three'
import * as map from '../api.ts'
import { createScenery } from './scenery.ts'

/** The road and the farmland around it. */
export const createLand: map.CreateLand = (track, nature) => {
  const road = map.createTrackModel(track), scenery = createScenery(track, nature)
  return {
    root: new THREE.Group().add(road.root, scenery.root),
    update({ wetness, snow, darkness }) { road.setWetness(wetness, snow); scenery.setSnow(snow); scenery.setDarkness(darkness) },
  }
}
