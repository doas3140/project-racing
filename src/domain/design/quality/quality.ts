/** sharpness: most pixels drawn per screen point. shadows: size of the shadow picture. nature and rain: how much of it, from 0 to 1. */
export type Quality = { sharpness: number, shadows: number, nature: number, rain: number }

/** For playing. */
export const FULL: Quality = { sharpness: 2, shadows: 4096, nature: 1, rain: 1 }

/** For a phone: less to draw, so it stays smooth and the phone does not get hot. */
export const PHONE: Quality = { sharpness: 1.5, shadows: 1024, nature: 0.5, rain: 0.5 }

/** For developing. The world is rebuilt after every code change, so it has less to build and to draw. */
export const LIGHT: Quality = { sharpness: 1, shadows: 1024, nature: 0.35, rain: 0.5 }
