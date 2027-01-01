import * as THREE from "three";

export interface Daylight {
  sky: number;
  /** Distance at which everything disappears in haze. */
  sight: number;
  sun: number;
  sunColor: number;
  ambient: number;
}

/** Sun, sky and haze. Returns a function that changes them while the game runs. */
export function addDaylight(scene: THREE.Scene, first: Daylight): (light: Daylight) => void {
  const sky = new THREE.Color(first.sky);
  const fog = new THREE.Fog(first.sky, 1, first.sight);
  const sun = new THREE.DirectionalLight(first.sunColor, first.sun);
  const ambient = new THREE.HemisphereLight(0xffffff, 0x8a7a66, first.ambient);
  sun.position.set(300, 420, 160);
  scene.background = sky;
  scene.fog = fog;
  scene.add(sun, ambient);
  const change = (light: Daylight) => {
    sky.set(light.sky);
    fog.color.copy(sky);
    fog.near = light.sight * 0.25;
    fog.far = light.sight;
    sun.intensity = light.sun;
    sun.color.set(light.sunColor);
    ambient.intensity = light.ambient;
  };
  change(first);
  return change;
}
