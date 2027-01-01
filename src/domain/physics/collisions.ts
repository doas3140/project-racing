import type { Body } from "./body";

export interface Size {
  width: number;
  length: number;
}

/** The middles of the front and the back half of a vehicle. */
function halves(body: Body, size: Size): { x: number; z: number }[] {
  const reach = (size.length - size.width) / 2;
  return [1, -1].map((end) => ({
    x: body.x + Math.sin(body.heading) * reach * end,
    z: body.z + Math.cos(body.heading) * reach * end,
  }));
}

/** Pushes two vehicles of the same size apart. Returns how hard they hit, in m/s. */
export function bump(a: Body, b: Body, size: Size, bounce = 0.3): number {
  if (Math.hypot(b.x - a.x, b.z - a.z) >= size.length) return 0;
  let distance = Infinity;
  let nx = 0;
  let nz = 0;
  for (const p of halves(a, size)) {
    for (const q of halves(b, size)) {
      const apart = Math.hypot(q.x - p.x, q.z - p.z);
      if (apart >= distance || apart === 0) continue;
      distance = apart;
      nx = (q.x - p.x) / apart;
      nz = (q.z - p.z) / apart;
    }
  }
  if (distance >= size.width) return 0;
  const overlap = (size.width - distance) / 2;
  a.x -= nx * overlap;
  a.z -= nz * overlap;
  b.x += nx * overlap;
  b.z += nz * overlap;
  const closing = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
  if (closing <= 0) return 0;
  const kick = (closing * (1 + bounce)) / 2;
  a.vx -= nx * kick;
  a.vz -= nz * kick;
  b.vx += nx * kick;
  b.vz += nz * kick;
  return closing;
}

/** Stops a body at something that cannot move. The normal points away from it. Returns the hit in m/s. */
export function hitSolid(body: Body, nx: number, nz: number, depth: number, bounce = 0.25): number {
  body.x += nx * depth;
  body.z += nz * depth;
  const closing = -(body.vx * nx + body.vz * nz);
  if (closing <= 0) return 0;
  body.vx += nx * closing * (1 + bounce);
  body.vz += nz * closing * (1 + bounce);
  return closing;
}
