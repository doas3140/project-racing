/** The keys for each player. The names are places on the keyboard, so they work in every language. */
export const KEYS = [
  { gas: 'KeyW', left: 'KeyA', brake: 'KeyS', right: 'KeyD', less: 'KeyQ', more: 'KeyE', item: 'Space', choices: ['Digit1', 'Digit2', 'Digit3', 'Digit4'] },
  { gas: 'ArrowUp', left: 'ArrowLeft', brake: 'ArrowDown', right: 'ArrowRight', less: 'Comma', more: 'Period', item: 'Enter', choices: ['Digit7', 'Digit8', 'Digit9', 'Digit0'] },
]

export type Held = Record<string, boolean>

/** Whose key this is, or -1. */
export const owner = (code: string) => KEYS.findIndex(({ choices, ...pedals }) => [...choices, ...Object.values(pedals)].includes(code))

export function pedals(held: Held, player: number) {
  const keys = KEYS[player], on = (code: string) => held[code] ? 1 : 0
  return { gas: on(keys.gas), brake: on(keys.brake), steer: on(keys.right) - on(keys.left) }
}

/** Which way a player moves the autopilot slider. -1 is less, 1 is more. */
export const slider = (held: Held, player: number) => Number(held[KEYS[player].more] ?? false) - Number(held[KEYS[player].less] ?? false)
