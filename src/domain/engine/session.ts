import type { MenuState } from "../menu/api";

/** Everything that must survive a code change. Plain data only. */
export interface Session {
  menu: MenuState;
  race: { modeId: string; players: number; paused: boolean; state: unknown } | null;
}

export function newSession(): Session {
  return { menu: { choice: 0, players: 1 }, race: null };
}
