import * as THREE from "three";

/** What one player's camera should follow. */
export interface Eye {
  x: number;
  y: number;
  z: number;
  heading: number;
  speed: number;
  distance: number;
  height: number;
}

/** Follows softly: turns a little late and opens up with speed. */
export class FollowCamera {
  readonly camera = new THREE.PerspectiveCamera(60, 1, 0.3, 4000);
  private heading?: number;

  follow(eye: Eye, dt: number, ground?: (x: number, z: number) => number): void {
    this.heading ??= eye.heading;
    const late = Math.atan2(Math.sin(eye.heading - this.heading), Math.cos(eye.heading - this.heading));
    this.heading += late * (1 - Math.exp(-dt * 6));
    const back = eye.distance + eye.speed * 0.02;
    const x = eye.x - Math.sin(this.heading) * back;
    const z = eye.z - Math.cos(this.heading) * back;
    const floor = ground ? ground(x, z) + 1.5 : -Infinity;
    this.camera.position.set(x, Math.max(eye.y + eye.height, floor), z);
    this.camera.lookAt(eye.x + Math.sin(this.heading) * 8, eye.y + 1, eye.z + Math.cos(this.heading) * 8);
    this.camera.fov = 58 + Math.min(20, eye.speed * 0.22);
  }
}
