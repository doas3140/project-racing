import * as THREE from "three";

/** Colors for the field. The first two belong to the players. */
export const TEAM_COLORS = [
  0xe5383b, 0x2f80ed, 0xf2c14e, 0x2a9d6f, 0x8e5bd0, 0xf07f2e, 0xe8e8e8, 0x26c6c6, 0xd94f8a, 0x6b7a3a, 0x3b3f58, 0xa8743f,
];

export function paint(color: number, shine = 0.35): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 1 - shine, metalness: shine * 0.25, side: THREE.DoubleSide });
}

/** A flat-sided look for land and rocks. */
export function matte(color: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: 1, flatShading: true, side: THREE.DoubleSide });
}
