import * as THREE from "three";
import { matte } from "./paint";

export interface Spot {
  x: number;
  y: number;
  z: number;
  size: number;
}

function scatter(geometry: THREE.BufferGeometry, color: number, spots: Spot[], lift: number): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, matte(color), spots.length);
  const thing = new THREE.Object3D();
  spots.forEach((spot, i) => {
    thing.position.set(spot.x, spot.y + lift * spot.size, spot.z);
    thing.rotation.y = i * 2.4;
    thing.scale.setScalar(spot.size);
    thing.updateMatrix();
    mesh.setMatrixAt(i, thing.matrix);
  });
  mesh.computeBoundingSphere();
  return mesh;
}

export function trees(spots: Spot[]): THREE.Group {
  const group = new THREE.Group();
  group.add(
    scatter(new THREE.CylinderGeometry(0.3, 0.45, 2, 6), 0x6b4a2f, spots, 1),
    scatter(new THREE.ConeGeometry(2, 5, 7), 0x2f6b3c, spots, 4),
  );
  return group;
}

/** Rocks with a radius equal to their size. */
export function rocks(spots: Spot[]): THREE.InstancedMesh {
  return scatter(new THREE.DodecahedronGeometry(1), 0x8d6a4a, spots, 0.25);
}
