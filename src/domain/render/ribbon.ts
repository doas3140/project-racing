import * as THREE from "three";
import * as math from "../math/api";

export interface RibbonShape {
  /** Edges, measured to the left of the middle line. */
  from: number;
  to: number;
  height: (along: number, left: number) => number;
  /** Draws only this part of the loop. */
  start?: number;
  end?: number;
}

/** A strip that follows a loop: a road, a line, a kerb or a wall. */
export function ribbon(loop: math.Loop, shape: RibbonShape, material: THREE.Material): THREE.Mesh {
  const start = shape.start ?? 0;
  const end = shape.end ?? loop.length;
  const steps = Math.max(1, Math.ceil((end - start) / loop.spacing));
  const positions: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const along = start + ((end - start) * i) / steps;
    for (const left of [shape.from, shape.to]) {
      const p = math.pointAt(loop, along, left);
      positions.push(p.x, shape.height(along, left), p.z);
    }
    if (i < steps) index.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  return mesh;
}

/** An upright wall along a loop. */
export function wall(loop: math.Loop, left: number, base: (along: number) => number, height: number, material: THREE.Material): THREE.Mesh {
  const positions: number[] = [];
  const index: number[] = [];
  const count = loop.points.length;
  for (let i = 0; i <= count; i++) {
    const along = i * loop.spacing;
    const p = math.pointAt(loop, along, left);
    positions.push(p.x, base(along), p.z, p.x, base(along) + height, p.z);
    if (i < count) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return new THREE.Mesh(geometry, material);
}
