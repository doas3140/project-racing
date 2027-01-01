import * as THREE from "three";
import * as art from "../../art/api";

/** An open-wheel car: long nose, big wings and bare wheels. */
export function buildCar(color: number): THREE.Group {
  const car = new THREE.Group();
  const body = art.paint(color, 0.6);
  const black = art.paint(0x1d1f24, 0.3);
  car.add(
    art.wedge([0.95, 0.5, 2.9], [0, 0.48, 1.35], 0.35, 0.3, body),
    art.block([1.5, 0.5, 2], [0, 0.46, -0.7], body),
    art.wedge([0.55, 0.75, 1.9], [0, 0.95, -1.2], 0.9, 0.9, body),
    art.block([0.6, 0.3, 0.8], [0, 0.78, 0.1], black),
    art.block([1.95, 0.07, 0.5], [0, 0.22, 2.75], body),
    art.block([1.5, 0.35, 0.1], [0, 1.02, -2.45], body),
    art.block([1.5, 0.06, 0.45], [0, 1.2, -2.35], black),
    art.groundShadow(2.1, 5.4),
  );
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), art.paint(0xffffff, 0.6));
  helmet.position.set(0, 0.98, 0.05);
  car.add(helmet);
  for (const side of [-1, 1]) {
    car.add(art.wheel(0.36, 0.36, side * 0.85, 1.75), art.wheel(0.38, 0.44, side * 0.85, -1.7));
  }
  return car;
}
