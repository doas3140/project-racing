import * as math from '../../math/api.ts'

/** Buttons of an Xbox controller. */
export const BUTTON = { a: 0, b: 1, x: 2, y: 3, lb: 4, rb: 5, brake: 6, gas: 7, menu: 9, up: 12, down: 13, left: 14, right: 15 }
/** What is written on every button, in the order of their numbers. */
export const NAMES = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'left stick pressed', 'right stick pressed', 'arrow up', 'arrow down', 'arrow left', 'arrow right', 'Xbox']
/** The stick counts as four more buttons, so it can move through a menu. */
export const STICK = { left: 100, right: 101, up: 102, down: 103 }
/** The buttons for the four choices in the pit stop. */
export const CHOICES = [BUTTON.x, BUTTON.y, BUTTON.b, BUTTON.a]

/** All controllers the browser can see. It only shows one after a button was pressed on it. */
export const connected = () => [...navigator.getGamepads()].filter(pad => pad !== null && pad.connected) as Gamepad[]

export function pedals(pad: Gamepad) {
  const value = (button: number) => pad.buttons[button]?.value ?? 0
  const stick = pad.axes[0] ?? 0, away = math.clamp((Math.abs(stick) - 0.09) / 0.86)
  return {
    gas: Math.max(value(BUTTON.gas), value(BUTTON.a)), brake: value(BUTTON.brake),
    steer: math.clamp(Math.sign(stick) * away * (0.78 + 0.22 * away) + value(BUTTON.right) - value(BUTTON.left), -1, 1),
  }
}

/** Which way the right stick moves the autopilot slider, from -1 to 1. It needs a clear push, so a touch changes nothing. */
export function slider(pad: Gamepad) {
  const [, , x = 0, y = 0] = pad.axes
  return Math.abs(x) > Math.abs(y) ? Math.sign(x) * math.clamp((Math.abs(x) - 0.3) / 0.65) : 0
}

/** Every button that is down now. `before` is what was down a moment ago, so a stick at the edge does not press twice. */
export function down(pad: Gamepad, before: number[]) {
  const [x = 0, y = 0] = pad.axes, sideways = Math.abs(x) >= Math.abs(y)
  const pushed = (button: number, value: number, main: boolean) => before.includes(button) ? value > 0.35 : main && value > 0.6
  const stick = [pushed(STICK.left, -x, sideways) && STICK.left, pushed(STICK.right, x, sideways) && STICK.right, pushed(STICK.up, -y, !sideways) && STICK.up, pushed(STICK.down, y, !sideways) && STICK.down]
  return [...pad.buttons.flatMap((button, i) => button.pressed ? [i] : []), ...stick.filter(button => button !== false)]
}
