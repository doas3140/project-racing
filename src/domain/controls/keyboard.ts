import type { Input } from "./input";

interface Keys {
  left: string;
  right: string;
  up: string;
  down: string;
  boost: string;
  action: string;
}

const LAYOUTS: Keys[] = [
  { left: "KeyA", right: "KeyD", up: "KeyW", down: "KeyS", boost: "Space", action: "KeyE" },
  { left: "ArrowLeft", right: "ArrowRight", up: "ArrowUp", down: "ArrowDown", boost: "ShiftRight", action: "Enter" },
];

export function keyboardInput(held: Set<string>, player: number): Input {
  const keys = LAYOUTS[player]!;
  const on = (key: string) => (held.has(key) ? 1 : 0);
  return {
    steer: on(keys.right) - on(keys.left),
    throttle: on(keys.up),
    brake: on(keys.down),
    boost: held.has(keys.boost),
    action: held.has(keys.action),
  };
}
