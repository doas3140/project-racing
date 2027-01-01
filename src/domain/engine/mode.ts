import type { Input } from "../controls/api";
import type { Panel } from "../menu/api";
import type { View } from "../render/api";
import type { MotorSound } from "../sounds/api";

export interface RaceOptions {
  players: number;
  seed: number;
}

/**
 * One complete game. The state is plain data and holds everything that changes,
 * so a race survives a code change exactly as it was.
 */
export interface Mode<S> {
  id: string;
  name: string;
  tagline: string;
  howTo: string[];
  create(options: RaceOptions): S;
  step(state: S, inputs: Input[], dt: number): void;
  finished(state: S): boolean;
  view(state: S): View<S>;
  panel(state: S, player: number): Panel;
  motor(state: S, player: number): MotorSound;
}

// Each mode has its own kind of state, and the engine never looks inside it.
export type AnyMode = Mode<any>;
