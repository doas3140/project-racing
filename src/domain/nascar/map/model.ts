import * as THREE from "three";
import * as art from "../../art/api";
import * as math from "../../math/api";
import * as render from "../../render/api";
import { HALF_WIDTH, heightAt, INSIDE_WALL, oval } from "./oval";

export function buildOval(): THREE.Group {
  const group = new THREE.Group();
  const land = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), art.matte(0x6f9950));
  land.rotation.x = -Math.PI / 2;
  land.position.y = -0.1;
  group.add(land);

  const above = (lift: number) => (along: number, left: number) => heightAt(along, left) + lift;
  const white = art.paint(0xf4f4f4);
  const yellow = art.paint(0xf2c14e);
  group.add(
    render.ribbon(oval, { from: -HALF_WIDTH, to: HALF_WIDTH, height: above(0) }, art.paint(0x565861, 0.1)),
    render.ribbon(oval, { from: HALF_WIDTH, to: INSIDE_WALL, height: () => 0 }, art.paint(0x73757c, 0.05)),
    render.ribbon(oval, { from: HALF_WIDTH - 0.5, to: HALF_WIDTH - 0.1, height: above(0.05) }, yellow),
    render.ribbon(oval, { from: -HALF_WIDTH, to: HALF_WIDTH, height: above(0.06), start: -1, end: 1 }, white),
    render.wall(oval, -HALF_WIDTH - 0.2, (along) => heightAt(along, -HALF_WIDTH), 1.3, white),
    render.wall(oval, INSIDE_WALL, () => 0, 0.9, art.paint(0xc9ccd3)),
  );

  // The grandstand along the main straight, filled with a colorful crowd.
  const crowd = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 1, 0.7), art.paint(0xffffff), 2600);
  const person = new THREE.Object3D();
  const color = new THREE.Color();
  for (let row = 0; row < 13; row++) {
    const x = -HALF_WIDTH - 12 - row * 2.2;
    group.add(art.block([2.2, 2 + row * 1.3, 280], [x, 1 + row * 0.65, 0], art.paint(0x9a9da6)));
    for (let i = 0; i < 200; i++) {
      const n = row * 200 + i;
      person.position.set(x, 2.5 + row * 1.3, -139 + i * 1.4);
      person.updateMatrix();
      crowd.setMatrixAt(n, person.matrix);
      crowd.setColorAt(n, color.set(art.TEAM_COLORS[Math.floor(math.noise(n * 7.3, 3.1, 9) * art.TEAM_COLORS.length)]!));
    }
  }
  group.add(crowd);

  const middle = math.pointAt(oval, oval.length / 4, 150);
  group.add(art.block([14, 22, 14], [middle.x, 11, 0], art.paint(0x2f3e66)), art.block([20, 5, 20], [middle.x, 24, 0], yellow));
  return group;
}
