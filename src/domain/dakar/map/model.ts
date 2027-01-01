import * as THREE from "three";
import * as art from "../../art/api";
import { heightAt, softnessAt, type Desert } from "./desert";

const CELL = 7;
const MARGIN = 420;

export interface DesertModel {
  group: THREE.Group;
  flags: THREE.Group[];
}

export function buildDesert(desert: Desert): DesertModel {
  const group = new THREE.Group();
  group.add(buildGround(desert));
  group.add(art.rocks(desert.rocks.map((rock) => ({ ...rock, y: heightAt(desert, rock.x, rock.z) }))));

  const flags = desert.waypoints.map((point, i) => {
    const last = i === desert.waypoints.length - 1;
    const flag = new THREE.Group();
    const cloth = art.paint(last ? 0xf4f4f4 : 0xe5383b);
    cloth.emissive.set(last ? 0x888888 : 0x8a1517);
    flag.add(art.block([0.25, 14, 0.25], [0, 7, 0], art.paint(0xf4f4f4)), art.block([5, 3, 0.15], [2.5, 12.4, 0], cloth));
    flag.position.set(point.x, heightAt(desert, point.x, point.z), point.z);
    return flag;
  });
  group.add(...flags);

  const depot = new THREE.Group();
  const tent = new THREE.Mesh(new THREE.ConeGeometry(6, 5, 4), art.matte(0x2f80ed));
  tent.position.set(9, 2.5, 0);
  depot.add(tent, art.block([1.4, 1.8, 1.4], [3, 0.9, 3], art.paint(0xf2c14e)), art.block([1.4, 1.8, 1.4], [3, 0.9, -3], art.paint(0xf2c14e)));
  depot.position.set(desert.depot.x, heightAt(desert, desert.depot.x, desert.depot.z), desert.depot.z);
  group.add(depot);
  return { group, flags };
}

function buildGround(desert: Desert): THREE.Mesh {
  const xs = [0, ...desert.waypoints.map((p) => p.x)];
  const zs = [0, ...desert.waypoints.map((p) => p.z)];
  const west = Math.min(...xs) - MARGIN;
  const south = Math.min(...zs) - MARGIN;
  const columns = Math.ceil((Math.max(...xs) + MARGIN - west) / CELL);
  const lines = Math.ceil((Math.max(...zs) + MARGIN - south) / CELL);
  const positions = new Float32Array((columns + 1) * (lines + 1) * 3);
  const colors = new Float32Array(positions.length);
  const hard = new THREE.Color(0xb9875a);
  const soft = new THREE.Color(0xf0cd8c);
  const color = new THREE.Color();
  const index: number[] = [];
  for (let line = 0; line <= lines; line++) {
    for (let column = 0; column <= columns; column++) {
      const i = line * (columns + 1) + column;
      const x = west + column * CELL;
      const z = south + line * CELL;
      positions.set([x, heightAt(desert, x, z), z], i * 3);
      color.copy(hard).lerp(soft, softnessAt(desert, x, z)).toArray(colors, i * 3);
      if (line < lines && column < columns) {
        const up = i + columns + 1;
        index.push(i, up, i + 1, i + 1, up, up + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
}
