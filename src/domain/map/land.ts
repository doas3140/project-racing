import type * as THREE from 'three'
import type { Track } from './track.ts'

/** Everything on the ground. wetness and snow from 0 to 100, darkness from 0 to 1. */
export type Land = { root: THREE.Object3D, update: (now: { wetness: number, snow: number, darkness: number }) => void }
/** nature: how much there is to see, from 0 to 1. */
export type CreateLand = (track: Track, nature: number) => Land
