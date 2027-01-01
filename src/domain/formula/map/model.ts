import * as THREE from "three";
import * as art from "../../art/api";
import * as math from "../../math/api";
import * as render from "../../render/api";
import { boxOf, circuit, HALF_WIDTH, PIT } from "./circuit";

export function buildCircuit(): { group: THREE.Group; road: THREE.MeshStandardMaterial } {
  const group = new THREE.Group();
  const road = art.paint(0x4a4d55, 0.1);
  const flat = (height: number) => () => height;

  const grass = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), art.matte(0x5d9a4c));
  grass.rotation.x = -Math.PI / 2;
  grass.position.y = -0.06;
  group.add(grass);

  group.add(render.ribbon(circuit, { from: -HALF_WIDTH, to: HALF_WIDTH, height: flat(0.02) }, road));
  group.add(render.ribbon(circuit, { from: PIT.far, to: PIT.near, height: flat(0.01), start: PIT.from, end: PIT.to }, art.paint(0x63666f, 0.1)));

  const red = art.paint(0xd63a35);
  const white = art.paint(0xf1f1f1);
  for (let i = 0; i < circuit.points.length; i += 2) {
    if (Math.abs(circuit.curves[i]!) < 0.006) continue;
    const start = i * circuit.spacing;
    for (const side of [-1, 1]) {
      const edges = [side * HALF_WIDTH, side * (HALF_WIDTH + 0.9)].sort((a, b) => a - b);
      group.add(
        render.ribbon(
          circuit,
          { from: edges[0]!, to: edges[1]!, height: flat(0.05), start, end: start + circuit.spacing * 2 },
          i % 4 === 0 ? red : white,
        ),
      );
    }
  }

  group.add(render.ribbon(circuit, { from: -HALF_WIDTH, to: HALF_WIDTH, height: flat(0.04), start: -0.7, end: 0.7 }, white));
  for (let team = 0; team < 6; team++) {
    const color = art.paint(art.TEAM_COLORS[team]!);
    const box = boxOf(team);
    group.add(render.ribbon(circuit, { from: PIT.boxLane - 1.6, to: PIT.boxLane + 1.6, height: flat(0.04), start: box - 3.5, end: box + 3.5 }, color));
    const at = math.pointAt(circuit, box, PIT.far - 5);
    group.add(art.block([7, 4.5, 10.5], [at.x, 2.25, at.z], color));
  }

  const spots: art.Spot[] = [];
  for (let i = 0; i < 900; i++) {
    const x = math.noise(i, 1, 5) * 900 - 240;
    const z = math.noise(i, 2, 5) * 1000 - 440;
    if (Math.abs(math.placeOf(circuit, x, z).left) < 32) continue;
    if (Math.hypot(...nearest(x, z)) < 32) continue;
    spots.push({ x, y: 0, z, size: 0.8 + math.noise(i, 3, 5) * 0.9 });
  }
  group.add(art.trees(spots));
  return { group, road };
}

function nearest(x: number, z: number): [number, number] {
  const p = math.pointAt(circuit, math.placeOf(circuit, x, z).along);
  return [p.x - x, p.z - z];
}
