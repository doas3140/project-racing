import * as physics from '../../../physics/api.ts'

/** How much air each wing catches. */
export const WINGS = { standard: { drag: 1.55, downforce: 2.7 }, spoiler: { drag: 2, downforce: 3.6 }, none: { drag: 8, downforce: 1 } }
export type Wing = keyof typeof WINGS

/** Forces in newtons. Fast cars are pushed onto the road, and slowed down. */
export function forces(wing: Wing, speed: number, density: number) {
  const { drag, downforce } = WINGS[wing]
  return { drag: physics.airForce(density, drag, speed), downforce: Math.abs(physics.airForce(density, downforce, speed)) }
}
