import * as THREE from "three";
import * as art from "../../art/api";

/** A heavy closed car with a roof, a big bumper and a low rear spoiler. */
export function buildCar(color: number): THREE.Group {
  const car = new THREE.Group();
  const body = art.paint(color, 0.55);
  const glass = art.paint(0x20242c, 0.8);
  const white = art.paint(0xf4f4f4, 0.4);
  car.add(
    art.wedge([1.95, 0.62, 1.9], [0, 0.56, 1.5], 0.94, 0.55, body),
    art.block([1.95, 0.62, 3], [0, 0.56, -0.95], body),
    art.wedge([1.6, 0.52, 2.3], [0, 1.1, -0.45], 0.9, 0.5, glass),
    art.block([1.4, 0.06, 1.1], [0, 1.37, -0.85], body),
    art.block([1.8, 0.28, 0.06], [0, 1, -2.4], body),
    art.block([0.04, 0.4, 0.8], [0.99, 0.6, -0.5], white),
    art.block([0.04, 0.4, 0.8], [-0.99, 0.6, -0.5], white),
    art.groundShadow(2.3, 5.1),
  );
  for (const side of [-1, 1]) {
    car.add(art.wheel(0.36, 0.3, side * 0.88, 1.45), art.wheel(0.36, 0.3, side * 0.88, -1.45));
  }
  return car;
}
