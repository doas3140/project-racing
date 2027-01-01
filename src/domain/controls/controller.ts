import type { Input } from "./input";

const DEAD_ZONE = 0.12;

/** Ignores tiny stick movements and makes small ones gentler. */
export function softenStick(value: number): number {
  const size = Math.abs(value);
  if (size < DEAD_ZONE) return 0;
  return Math.sign(value) * ((size - DEAD_ZONE) / (1 - DEAD_ZONE)) ** 1.5;
}

export function controllerInput(pad: Gamepad): Input {
  return {
    steer: softenStick(pad.axes[0] ?? 0),
    throttle: pad.buttons[7]?.value ?? 0,
    brake: pad.buttons[6]?.value ?? 0,
    boost: pad.buttons[0]?.pressed ?? false,
    action: pad.buttons[2]?.pressed ?? false,
  };
}
