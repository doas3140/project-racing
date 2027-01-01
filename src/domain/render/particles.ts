import * as THREE from "three";

/** Rain, dust or sand that fills the air around a place. */
export function airborne(count: number, color: number, size: number, box = 70) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < positions.length; i++) positions[i] = (Math.random() - 0.5) * box;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0, depthWrite: false });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return {
    points,
    /** Moves the cloud along with a place. Strength goes from 0 to 1. */
    blow(at: { x: number; y: number; z: number }, wind: { x: number; y: number; z: number }, strength: number, dt: number) {
      points.visible = strength > 0.02;
      material.opacity = strength * 0.7;
      if (!points.visible) return;
      points.position.set(at.x, at.y, at.z);
      const move = [wind.x * dt, wind.y * dt, wind.z * dt];
      for (let i = 0; i < positions.length; i++) {
        let next = positions[i]! + move[i % 3]!;
        if (next > box / 2) next -= box;
        if (next < -box / 2) next += box;
        positions[i] = next;
      }
      geometry.attributes.position!.needsUpdate = true;
    },
  };
}
