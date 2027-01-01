import * as math from "../../math/api";

const STRAIGHT = 320;
const RADIUS = 150;

/** Two straights and two long left bends. The start line is halfway up the first straight. */
function shape(): math.Point[] {
  const path: math.Point[] = [];
  const bend = 90;
  for (let i = 0; i < 60; i++) path.push({ x: 0, z: (STRAIGHT / 2) * (i / 60) });
  for (let i = 0; i < bend; i++) {
    const a = Math.PI * (i / bend);
    path.push({ x: RADIUS - RADIUS * Math.cos(a), z: STRAIGHT / 2 + RADIUS * Math.sin(a) });
  }
  for (let i = 0; i < 120; i++) path.push({ x: RADIUS * 2, z: STRAIGHT / 2 - STRAIGHT * (i / 120) });
  for (let i = 0; i < bend; i++) {
    const a = Math.PI * (i / bend);
    path.push({ x: RADIUS + RADIUS * Math.cos(a), z: -STRAIGHT / 2 - RADIUS * Math.sin(a) });
  }
  for (let i = 0; i < 60; i++) path.push({ x: 0, z: (-STRAIGHT / 2) * (1 - i / 60) });
  return path;
}

export const oval = math.evenLoop(shape(), 4);
/** The wall is on the right, the flat apron and the grass are on the left. */
export const HALF_WIDTH = 10;
export const INSIDE_WALL = 17;

/** How steep the road leans here, from 0 on the straights to 1 in the bends. */
export function banking(along: number): number {
  const at = math.wrapAlong(oval, along) / oval.spacing;
  const reach = 9;
  let sum = 0;
  for (let i = -reach; i <= reach; i++) {
    const n = oval.curves.length;
    sum += Math.abs(oval.curves[(Math.floor(at) + i + n) % n]!) > 0.003 ? 1 : 0;
  }
  return sum / (reach * 2 + 1);
}

/** The outside of the road is higher than the inside. */
export function heightAt(along: number, left: number): number {
  const lean = 0.05 + banking(along) * 0.3;
  return Math.max(0, HALF_WIDTH - Math.max(left, -HALF_WIDTH)) * lean;
}
