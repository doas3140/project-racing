import { controllerInput } from "./controller";
import type { Input } from "./input";
import { keyboardInput } from "./keyboard";

export type MenuPress = "left" | "right" | "up" | "down" | "choose" | "pause";

export interface Devices {
  drive(player: number): Input;
  /** Menu buttons that went down since the last call. */
  presses(): MenuPress[];
  controllers(): number;
  stop(): void;
}

const MENU_KEYS: Record<string, MenuPress> = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowUp: "up",
  ArrowDown: "down",
  KeyA: "left",
  KeyD: "right",
  KeyW: "up",
  KeyS: "down",
  Enter: "choose",
  Space: "choose",
  Escape: "pause",
};

function menuButtons(pad: Gamepad): MenuPress[] {
  const pressed = (i: number) => pad.buttons[i]?.pressed;
  const [x = 0, y = 0] = pad.axes;
  const found: MenuPress[] = [];
  if (pressed(14) || x < -0.6) found.push("left");
  if (pressed(15) || x > 0.6) found.push("right");
  if (pressed(12) || y < -0.6) found.push("up");
  if (pressed(13) || y > 0.6) found.push("down");
  if (pressed(0)) found.push("choose");
  if (pressed(9)) found.push("pause");
  return found;
}

function stronger(a: Input, b: Input): Input {
  return {
    steer: Math.abs(a.steer) > Math.abs(b.steer) ? a.steer : b.steer,
    throttle: Math.max(a.throttle, b.throttle),
    brake: Math.max(a.brake, b.brake),
    boost: a.boost || b.boost,
    action: a.action || b.action,
  };
}

export function connect(): Devices {
  const held = new Set<string>();
  const before = new Map<number, Set<MenuPress>>();
  let waiting: MenuPress[] = [];

  const pads = () => navigator.getGamepads().filter((pad) => pad !== null && pad.connected) as Gamepad[];
  const down = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.code.startsWith("Arrow") || event.code === "Space") event.preventDefault();
    const press = MENU_KEYS[event.code];
    if (press && !event.repeat) waiting.push(press);
    held.add(event.code);
  };
  const up = (event: KeyboardEvent) => held.delete(event.code);
  const release = () => held.clear();
  addEventListener("keydown", down);
  addEventListener("keyup", up);
  addEventListener("blur", release);

  return {
    drive(player) {
      const keys = keyboardInput(held, player);
      const pad = pads()[player];
      return pad ? stronger(keys, controllerInput(pad)) : keys;
    },
    presses() {
      const found = waiting;
      waiting = [];
      for (const pad of pads()) {
        const now = new Set(menuButtons(pad));
        // A controller seen for the first time may still have a button held.
        const last = before.get(pad.index) ?? now;
        for (const press of now) if (!last.has(press)) found.push(press);
        before.set(pad.index, now);
      }
      return found;
    },
    controllers: () => pads().length,
    stop() {
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
      removeEventListener("blur", release);
    },
  };
}
