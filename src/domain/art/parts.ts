import * as THREE from "three";
import { paint } from "./paint";

export function block(
  size: [width: number, height: number, length: number],
  at: [x: number, y: number, z: number],
  material: THREE.Material,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...at);
  return mesh;
}

/** A block whose front end is narrower and lower, for noses and cabins. */
export function wedge(
  size: [width: number, height: number, length: number],
  at: [x: number, y: number, z: number],
  narrow: number,
  low: number,
  material: THREE.Material,
): THREE.Mesh {
  const mesh = block(size, at, material);
  const corners = mesh.geometry.attributes.position!;
  for (let i = 0; i < corners.count; i++) {
    if (corners.getZ(i) < 0) continue;
    corners.setX(i, corners.getX(i) * narrow);
    if (corners.getY(i) > 0) corners.setY(i, corners.getY(i) * low);
  }
  mesh.geometry.computeVertexNormals();
  return mesh;
}

export function wheel(radius: number, width: number, x: number, z: number): THREE.Group {
  const group = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 18), paint(0x17181b, 0.1));
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.55, radius * 0.55, width * 1.04, 8), paint(0xb9bec7, 0.7));
  tire.rotation.z = Math.PI / 2;
  rim.rotation.z = Math.PI / 2;
  group.add(tire, rim);
  group.position.set(x, radius, z);
  return group;
}

/** A soft dark patch below a vehicle, so it does not seem to float. */
export function groundShadow(width: number, length: number): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, length),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.05;
  return mesh;
}
