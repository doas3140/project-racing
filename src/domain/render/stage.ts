import * as THREE from "three";
import { FollowCamera, type Eye } from "./eye";

/** What a game mode shows: a scene, and how to match it to the state. */
export interface View<S> {
  scene: THREE.Scene;
  update(state: S, dt: number): void;
  eye(state: S, player: number): Eye;
  /** Height of the ground, so a camera never ends up below it. */
  ground?(x: number, z: number): number;
}

export interface Stage {
  draw(view: View<unknown>, state: unknown, players: number, dt: number): void;
  /** Forget the cameras, for example when a new race starts. */
  resetCameras(): void;
  stop(): void;
}

/** One picture on the screen, split side by side when two people play. */
export function openStage(root: HTMLElement): Stage {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setScissorTest(true);
  root.prepend(renderer.domElement);
  let cameras = [new FollowCamera(), new FollowCamera()];

  const fit = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(innerWidth, innerHeight);
  };
  fit();
  addEventListener("resize", fit);

  return {
    draw(view, state, players, dt) {
      view.update(state, dt);
      const width = innerWidth / players;
      for (let player = 0; player < players; player++) {
        const eye = view.eye(state, player);
        const follow = cameras[player]!;
        follow.follow(eye, dt, view.ground?.bind(view));
        follow.camera.aspect = width / innerHeight;
        follow.camera.updateProjectionMatrix();
        renderer.setViewport(player * width, 0, width, innerHeight);
        renderer.setScissor(player * width, 0, width, innerHeight);
        renderer.render(view.scene, follow.camera);
      }
    },
    resetCameras() {
      cameras = [new FollowCamera(), new FollowCamera()];
    },
    stop() {
      removeEventListener("resize", fit);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

/** Frees everything a scene holds on the graphics card. */
export function clearScene(scene: THREE.Scene): void {
  scene.traverse((thing) => {
    if (!(thing instanceof THREE.Mesh || thing instanceof THREE.Points)) return;
    thing.geometry.dispose();
    for (const material of [thing.material].flat()) material.dispose();
  });
}
