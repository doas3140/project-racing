export type Body = { x: number, z: number, vx: number, vz: number }

/** Pushes two equal round bodies apart and lets them bounce. Returns how hard they hit, 0 for no contact.
 * apart: for long bodies, how much further apart the two parts that touch are than the two middles. */
export function collide(a: Body, b: Body, radius: number, bounce: number, apart = { x: 0, z: 0 }) {
  let nx = b.x - a.x + apart.x, nz = b.z - a.z + apart.z
  const distance = Math.hypot(nx, nz)
  if (distance >= radius * 2) return 0
  if (distance < 1e-6) { nx = 1; nz = 0 } else { nx /= distance; nz /= distance }
  const overlap = (radius * 2 - distance) / 2
  a.x -= nx * overlap; a.z -= nz * overlap
  b.x += nx * overlap; b.z += nz * overlap
  const closing = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz
  if (closing <= 0) return 0
  const push = closing * (1 + bounce) / 2
  a.vx -= nx * push; a.vz -= nz * push
  b.vx += nx * push; b.vz += nz * push
  return closing
}
