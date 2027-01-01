import * as THREE from "three";
import * as art from "../../art/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as render from "../../render/api";
import { buildCar } from "../car/api";
import { buildCircuit } from "../map/api";
import type { Race } from "../race/api";

export function view(race: Race): render.View<Race> {
  const scene = new THREE.Scene();
  const light = render.addDaylight(scene, { sky: 0x9fd0f0, sight: 1500, sun: 2.6, sunColor: 0xfff2d8, ambient: 1.4 });
  const { group, road } = buildCircuit();
  const dry = new THREE.Color(0x4a4d55);
  const wet = new THREE.Color(0x23262e);
  const blue = new THREE.Color(0x9fd0f0);
  const gray = new THREE.Color(0x76828e);
  const cars = race.entries.map((_, i) => buildCar(art.TEAM_COLORS[i]!));
  const rain = Array.from({ length: race.players }, () => render.airborne(1400, 0xc4d8ea, 0.16));
  scene.add(group, ...cars, ...rain.map((r) => r.points));

  return {
    scene,
    update(state, dt) {
      const { rain: strength, wetness } = state.conditions;
      light({
        sky: blue.clone().lerp(gray, strength).getHex(),
        sight: math.mix(1500, 420, strength),
        sun: math.mix(2.6, 0.7, strength),
        sunColor: 0xfff2d8,
        ambient: 1.4,
      });
      road.color.copy(dry).lerp(wet, wetness);
      road.roughness = math.mix(0.9, 0.25, wetness);
      state.entries.forEach(({ car }, i) => {
        cars[i]!.position.set(car.body.x, 0.03, car.body.z);
        cars[i]!.rotation.y = car.body.heading;
      });
      rain.forEach((drops, i) => {
        const { body } = state.entries[i]!.car;
        drops.blow({ x: body.x, y: 15, z: body.z }, { x: -body.vx * 0.5, y: -38, z: -body.vz * 0.5 }, strength, dt);
      });
    },
    eye(state, player) {
      const { body } = state.entries[player]!.car;
      return { x: body.x, y: 0, z: body.z, heading: body.heading, speed: physics.speed(body), distance: 7.5, height: 2.9 };
    },
  };
}
