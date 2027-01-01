import * as THREE from "three";
import * as art from "../../art/api";
import * as math from "../../math/api";
import * as physics from "../../physics/api";
import * as render from "../../render/api";
import { buildTruck } from "../car/api";
import type { Conditions, DayPart } from "../conditions/api";
import * as map from "../map/api";
import { desertOfRally, type Rally } from "../race/api";

const LIGHT: Record<DayPart, render.Daylight> = {
  morning: { sky: 0xf6cfa0, sight: 1300, sun: 2.4, sunColor: 0xffd7a0, ambient: 1.2 },
  noon: { sky: 0xa9d3ec, sight: 1500, sun: 3.2, sunColor: 0xffffff, ambient: 1.5 },
  night: { sky: 0x111a33, sight: 520, sun: 0.3, sunColor: 0x9db8ff, ambient: 0.35 },
};
const SAND = new THREE.Color(0xc9955b);

function lightOf(now: Conditions): render.Daylight {
  const base = LIGHT[now.part];
  const dust = now.part === "night" ? SAND.clone().multiplyScalar(0.2) : SAND;
  return {
    sky: new THREE.Color(base.sky).lerp(dust, now.storm).getHex(),
    sight: math.mix(base.sight, 95, now.storm ** 0.5),
    sun: base.sun * (1 - 0.6 * now.storm),
    sunColor: base.sunColor,
    ambient: base.ambient,
  };
}

export function view(rally: Rally): render.View<Rally> {
  const scene = new THREE.Scene();
  const light = render.addDaylight(scene, lightOf(rally.conditions));
  const trucks = rally.entries.map((_, i) => buildTruck(art.TEAM_COLORS[i]!));
  const sand = Array.from({ length: rally.players }, () => render.airborne(1100, 0xe0b070, 0.28));
  let desert = desertOfRally(rally);
  let land = map.buildDesert(desert);
  scene.add(land.group, ...trucks.map((t) => t.model), ...sand.map((s) => s.points));

  const up = new THREE.Vector3();
  const ahead = new THREE.Vector3();
  const left = new THREE.Vector3();
  const basis = new THREE.Matrix4();
  const goal = new THREE.Quaternion();

  function changeDesert(next: map.Desert): void {
    const old = new THREE.Scene();
    old.add(land.group);
    render.clearScene(old);
    desert = next;
    land = map.buildDesert(next);
    scene.add(land.group);
  }

  return {
    scene,
    update(state, dt) {
      const now = desertOfRally(state);
      if (now !== desert) changeDesert(now);
      light(lightOf(state.conditions));

      const leader = Math.min(...state.entries.slice(0, state.players).map((entry) => entry.next));
      land.flags.forEach((flag, i) => (flag.visible = i >= leader));

      state.entries.forEach(({ truck }, i) => {
        const { model, lamp } = trucks[i]!;
        const { body } = truck;
        model.position.set(body.x, body.y, body.z);
        // Lay the truck on the slope, softly, so it does not shake on small bumps.
        const d = 1.6;
        up.set(
          map.heightAt(desert, body.x - d, body.z) - map.heightAt(desert, body.x + d, body.z),
          d * 2,
          map.heightAt(desert, body.x, body.z - d) - map.heightAt(desert, body.x, body.z + d),
        ).normalize();
        ahead.set(Math.sin(body.heading), 0, Math.cos(body.heading));
        left.crossVectors(up, ahead).normalize();
        ahead.crossVectors(left, up);
        goal.setFromRotationMatrix(basis.makeBasis(left, up, ahead));
        if (dt === 0 || state.countdown > 0) model.quaternion.copy(goal);
        else model.quaternion.slerp(goal, 1 - Math.exp(-dt * (truck.flying ? 1.5 : 12)));
        // Only the players' lamps are real lights, because every light costs drawing time.
        lamp.intensity = i < state.players && state.conditions.part === "night" ? 260 : 0;
      });

      const { wind, storm } = state.conditions;
      sand.forEach((cloud, i) => {
        const { body } = state.entries[i]!.truck;
        const blow = { x: Math.sin(wind) * 34 - body.vx * 0.4, y: -1, z: Math.cos(wind) * 34 - body.vz * 0.4 };
        cloud.blow({ x: body.x, y: body.y + 8, z: body.z }, blow, storm, dt);
      });
    },
    eye(state, player) {
      const { body } = state.entries[player]!.truck;
      return { x: body.x, y: body.y, z: body.z, heading: body.heading, speed: physics.speed(body), distance: 9.5, height: 4.6 };
    },
    ground: (x, z) => map.heightAt(desert, x, z),
  };
}
