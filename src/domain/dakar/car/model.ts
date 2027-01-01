import * as THREE from "three";
import * as art from "../../art/api";

/** A tall rally truck with big wheels, a roof rack and spare tires. */
export function buildTruck(color: number): { model: THREE.Group; lamp: THREE.SpotLight } {
  const model = new THREE.Group();
  const body = art.paint(color, 0.4);
  const dark = art.paint(0x24262b, 0.3);
  const lights = art.paint(0xfff3c4);
  lights.emissive.set(0xffe9a0);
  model.add(
    art.wedge([1.9, 0.75, 1.6], [0, 1.15, 1.45], 0.92, 0.7, body),
    art.block([2, 0.8, 2.9], [0, 1.15, -0.75], body),
    art.wedge([1.7, 0.75, 1.7], [0, 1.85, -0.1], 0.94, 0.75, dark),
    art.block([1.6, 0.08, 1.5], [0, 2.3, -0.35], body),
    art.block([1.3, 0.16, 0.12], [0, 2.42, 0.35], lights),
    art.block([2, 0.25, 0.3], [0, 0.75, 2.3], dark),
    art.groundShadow(2.5, 4.9),
  );
  const spare = art.wheel(0.45, 0.3, 0, -1.6);
  spare.position.y = 1.75;
  spare.rotation.z = Math.PI / 2;
  model.add(spare);
  for (const side of [-1, 1]) {
    model.add(art.wheel(0.52, 0.42, side * 1, 1.5), art.wheel(0.52, 0.42, side * 1, -1.45));
  }
  const lamp = new THREE.SpotLight(0xffedc2, 0, 170, 0.6, 0.6, 0.9);
  lamp.position.set(0, 2.5, 1);
  lamp.target.position.set(0, 0, 30);
  model.add(lamp, lamp.target);
  return { model, lamp };
}
