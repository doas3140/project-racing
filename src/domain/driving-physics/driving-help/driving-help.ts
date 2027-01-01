import * as map from '../../map/api.ts'
import * as math from '../../math/api.ts'

/** This many meters to each side of the middle, the help lets the player choose where to drive. */
const FREE_SPACE = 2.5

/** What the car knows about the road. angle: how far it is turned away from the road, turn: how fast the road itself turns, side: meters to the right of the middle. */
export type Road = { angle: number, turn: number, side: number }

export function look(track: map.Track, index: number, heading: number, speed: number, side: number): Road {
  const perMeter = track.count / track.length, at = (meters: number) => (index + Math.round(meters * perMeter) + track.count) % track.count
  const way = (i: number) => Math.atan2(track.dx[i], track.dz[i])
  const near = Math.max(0, speed) * 0.15, a = way(at(near)), b = way(at(near + 6))
  return { angle: math.wrapAngle(heading - a), turn: math.wrapAngle(b - a) / 6 * speed, side }
}

/**
 * How fast the car should turn. free: how fast the player wants it to turn.
 * autopilot: 0 is only the player. At 1 the car follows the road, and the player can still pull it to a side.
 * It only steers, and never brakes or presses the gas. A car that points somewhere else is steered freely.
 */
export function steer(free: number, road: Road, speed: number, autopilot: number) {
  const share = autopilot * math.smoothstep(6, 18, speed) * (1 - math.smoothstep(0.8, 1.4, Math.abs(road.angle)))
  const outside = Math.sign(road.side) * Math.max(0, Math.abs(road.side) - FREE_SPACE)
  const follow = road.turn + 3 * (math.clamp(outside * 0.05, -0.3, 0.3) - road.angle)
  return free * (1 - 0.6 * share) + follow * share
}

/** Where to hold the wheel to drive to a place, from -1 (left) to 1 (right). */
export const steerTo = (car: { x: number, z: number, heading: number }, goal: { x: number, z: number }) =>
  math.clamp(-math.wrapAngle(Math.atan2(goal.x - car.x, goal.z - car.z) - car.heading) * 3, -1, 1)
