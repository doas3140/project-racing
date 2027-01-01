import { clamp, wrapAngle } from "./numbers";

export interface Point {
  x: number;
  z: number;
}

/** A closed path cut into pieces of equal length. */
export interface Loop {
  points: Point[];
  headings: number[];
  curves: number[];
  spacing: number;
  length: number;
}

/** A place described by the loop: how far along it, and how far to the left of it. */
export interface Place {
  along: number;
  left: number;
  heading: number;
}

function spline(a: number, b: number, c: number, d: number, t: number): number {
  return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
}

/** Draws a smooth closed path through the corners. */
export function smoothLoop(corners: Point[], spacing = 3): Loop {
  const n = corners.length;
  const fine: Point[] = [];
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((k) => corners[(i + k + n) % n]!) as [Point, Point, Point, Point];
    for (let k = 0; k < 40; k++) {
      fine.push({ x: spline(a.x, b.x, c.x, d.x, k / 40), z: spline(a.z, b.z, c.z, d.z, k / 40) });
    }
  }
  return evenLoop(fine, spacing);
}

/** Cuts a closed path into pieces of equal length. */
export function evenLoop(path: Point[], spacing = 3): Loop {
  const travelled = [0];
  for (let i = 0; i < path.length; i++) {
    const a = path[i]!;
    const b = path[(i + 1) % path.length]!;
    travelled.push(travelled[i]! + Math.hypot(b.x - a.x, b.z - a.z));
  }
  const length = travelled[path.length]!;
  const count = Math.round(length / spacing);
  const step = length / count;
  const points: Point[] = [];
  let at = 0;
  for (let i = 0; i < count; i++) {
    const goal = i * step;
    while (travelled[at + 1]! < goal) at++;
    const t = (goal - travelled[at]!) / (travelled[at + 1]! - travelled[at]! || 1);
    const a = path[at]!;
    const b = path[(at + 1) % path.length]!;
    points.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
  }
  const headings = points.map((_, i) => {
    const before = points[(i - 1 + count) % count]!;
    const after = points[(i + 1) % count]!;
    return Math.atan2(after.x - before.x, after.z - before.z);
  });
  const curves = headings.map(
    (_, i) => wrapAngle(headings[(i + 2) % count]! - headings[(i - 2 + count) % count]!) / (4 * step),
  );
  return { points, headings, curves, spacing: step, length };
}

export function wrapAlong(loop: Loop, along: number): number {
  return ((along % loop.length) + loop.length) % loop.length;
}

/** Turns a place on the loop into a position in the world. */
export function pointAt(loop: Loop, along: number, left = 0): Point & { heading: number } {
  const exact = wrapAlong(loop, along) / loop.spacing;
  const i = Math.floor(exact) % loop.points.length;
  const j = (i + 1) % loop.points.length;
  const t = exact - Math.floor(exact);
  const a = loop.points[i]!;
  const b = loop.points[j]!;
  const heading = loop.headings[i]! + wrapAngle(loop.headings[j]! - loop.headings[i]!) * t;
  return {
    x: a.x + (b.x - a.x) * t + Math.cos(heading) * left,
    z: a.z + (b.z - a.z) * t - Math.sin(heading) * left,
    heading,
  };
}

function closest(loop: Loop, x: number, z: number, from: number, to: number, step: number): number {
  const count = loop.points.length;
  let best = 0;
  let bestDistance = Infinity;
  for (let i = from; i < to; i += step) {
    const p = loop.points[(i + count) % count]!;
    const distance = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (distance >= bestDistance) continue;
    bestDistance = distance;
    best = (i + count) % count;
  }
  return best;
}

/** Finds the place on the loop that is closest to a position in the world. */
export function placeOf(loop: Loop, x: number, z: number): Place {
  // A rough look at the whole loop first, then a close look around the best piece.
  const rough = 6;
  const count = loop.points.length;
  let best = closest(loop, x, z, 0, count, rough);
  best = closest(loop, x, z, best - rough, best + rough + 1, 1);
  const p = loop.points[best]!;
  const heading = loop.headings[best]!;
  const ahead = (x - p.x) * Math.sin(heading) + (z - p.z) * Math.cos(heading);
  const left = (x - p.x) * Math.cos(heading) - (z - p.z) * Math.sin(heading);
  return { along: wrapAlong(loop, best * loop.spacing + clamp(ahead, -loop.spacing, loop.spacing)), left, heading };
}

/** The strongest speed that still lets a driver brake in time for every bend ahead. */
export function safeSpeed(loop: Loop, along: number, braking: number, reach: number, bendSpeed: (curve: number) => number): number {
  let safe = Infinity;
  for (let distance = 0; distance < reach; distance += loop.spacing) {
    const i = Math.floor(wrapAlong(loop, along + distance) / loop.spacing) % loop.curves.length;
    safe = Math.min(safe, Math.sqrt(bendSpeed(Math.abs(loop.curves[i]!)) ** 2 + 2 * braking * distance));
  }
  return safe;
}
