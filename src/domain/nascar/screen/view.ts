import * as THREE from "three";
import * as art from "../../art/api";
import * as physics from "../../physics/api";
import * as render from "../../render/api";
import { buildCar } from "../car/api";
import * as map from "../map/api";
import type { Race } from "../race/api";

export function view(race: Race): render.View<Race> {
  const scene = new THREE.Scene();
  render.addDaylight(scene, { sky: 0xf3b98a, sight: 2200, sun: 2.6, sunColor: 0xffd9a8, ambient: 1.3 });
  const cars = race.entries.map((_, i) => buildCar(art.TEAM_COLORS[i]!));
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(2, 12, 10), new THREE.MeshBasicMaterial({ color: 0x3ad16b }));
  beacon.position.set(-6, 17, 30);
  scene.add(map.buildOval(), ...cars, beacon);

  return {
    scene,
    update(state) {
      const blink = Math.floor(state.time * 4) % 2 === 0;
      beacon.material.color.set(state.caution.left > 0 ? (blink ? 0xffd23e : 0x6b5410) : 0x3ad16b);
      state.entries.forEach(({ car, place }, i) => {
        const model = cars[i]!;
        const height = map.heightAt(place.along, place.left);
        const lean = (map.heightAt(place.along, place.left - 1) - map.heightAt(place.along, place.left + 1)) / 2;
        model.position.set(car.body.x, height + 0.03, car.body.z);
        model.rotation.set(0, car.body.heading, -Math.atan(lean));
      });
    },
    eye(state, player) {
      const { car, place } = state.entries[player]!;
      const { body } = car;
      const y = map.heightAt(place.along, place.left);
      return { x: body.x, y, z: body.z, heading: body.heading, speed: physics.speed(body), distance: 8.5, height: 3.4 };
    },
  };
}
