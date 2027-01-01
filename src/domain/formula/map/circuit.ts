import * as math from "../../math/api";

const CORNERS: math.Point[] = [
  [0, 0], [0, 180], [20, 300], [110, 340], [190, 290], [180, 190], [250, 130], [350, 170], [430, 110],
  [410, -20], [310, -70], [230, -20], [150, -70], [170, -170], [110, -240], [30, -200], [0, -110],
].map(([x, z]) => ({ x: x!, z: z! }));

export const circuit = math.smoothLoop(CORNERS);
export const HALF_WIDTH = 7;

/** The pit lane runs along the right side of the main straight. */
export const PIT = { from: -80, to: 120, near: -8, far: -17, lane: -10.3, boxLane: -14.9 };

/** Every team has its own box, so nobody has to wait behind another car. */
export function boxOf(team: number): number {
  return 12 + team * 12;
}

/** Distance from the start line, negative before it. */
export function fromLine(along: number): number {
  return along > circuit.length / 2 ? along - circuit.length : along;
}

export function inPitLane(along: number, left: number): boolean {
  const at = fromLine(along);
  return at > PIT.from && at < PIT.to && left < PIT.near && left > PIT.far;
}

export type Ground = "road" | "pit" | "grass";

export function groundAt(along: number, left: number): Ground {
  if (Math.abs(left) <= HALF_WIDTH + 0.8) return "road";
  return inPitLane(along, left) ? "pit" : "grass";
}
