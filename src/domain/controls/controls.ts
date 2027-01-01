import * as controller from './controller/api.ts'
import * as vibration from './controller/vibration/api.ts'
import * as keyboard from './keyboard/api.ts'

/**
 * held: keys that are down. taps: buttons that were just pressed, until someone uses them.
 * seats: the controller number of each player, or null. The keyboard always works too.
 * alone: one person plays, and has the whole keyboard and every controller.
 */
export type Controls = { held: keyboard.Held, taps: string[], controllersOn: boolean, alone: boolean, seats: (number | null)[], down: Record<number, number[]>, lost: number | null }

/** Whose keys a player uses. */
const hands = (controls: Controls, player: number) => controls.alone && player === 0 ? [0, 1] : [player]

export const create = (): Controls => ({ held: {}, taps: [], controllersOn: true, alone: false, seats: [null, null], down: {}, lost: null })

/** Starts listening to the keyboard. Returns a function that stops it. */
export function listen(controls: Controls) {
  const press = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (event.code.startsWith('Arrow') || event.code === 'Space') event.preventDefault()               // The page must not scroll
    if (!event.repeat) controls.taps.push(event.code)
    controls.held[event.code] = true
    if (controls.lost !== null && hands(controls, controls.lost).includes(keyboard.owner(event.code))) controls.lost = null     // This player went on with the keyboard
  }
  const release = (event: KeyboardEvent) => { controls.held[event.code] = false }
  const forget = () => { controls.held = {} }                                // Keys get stuck when the window loses focus
  addEventListener('keydown', press); addEventListener('keyup', release); addEventListener('blur', forget)
  return () => { removeEventListener('keydown', press); removeEventListener('keyup', release); removeEventListener('blur', forget) }
}

/** Looks at the controllers. A new one gets a free seat as soon as any button is pressed on it. */
export function lookAtControllers(controls: Controls) {
  if (!controls.controllersOn) return
  const pads = controller.connected()
  controls.seats.forEach((seat, player) => {
    if (seat === null || pads.some(pad => pad.index === seat)) return
    controls.seats[player] = null
    controls.lost = player
  })
  for (const pad of pads) {
    const before = controls.down[pad.index] ?? [], now = controller.down(pad, before), fresh = now.filter(button => !before.includes(button))
    controls.down[pad.index] = now
    if (!fresh.length) continue
    const player = controls.seats.indexOf(pad.index)
    if (player >= 0) { for (const button of fresh) controls.taps.push('controller' + player + ':' + button); continue }
    const free = controls.alone ? 0 : controls.seats.indexOf(null)            // Alone, you drive with the one you pressed last
    if (free < 0 || fresh.every(button => button >= controller.STICK.left)) continue      // Only a real button takes a seat
    controls.seats[free] = pad.index
    if (controls.lost === free) controls.lost = null
  }
}

export const leaveSeat = (controls: Controls, player: number) => { controls.seats[player] = null }

/** One person plays, or two. */
export function setAlone(controls: Controls, alone: boolean) {
  if (alone && !controls.alone) controls.seats = [controls.seats[0] ?? controls.seats[1], null]
  controls.alone = alone
  controls.lost = null
}

export function setControllers(controls: Controls, on: boolean) {
  controls.controllersOn = on
  controls.lost = null
  if (!on) controls.seats = [null, null]
}

function controllerOf(controls: Controls, player: number) {
  const seat = controls.seats[player]
  return seat === null ? undefined : controller.connected().find(pad => pad.index === seat)
}

/** Which way a player moves the autopilot slider, from -1 (less) to 1 (more). */
export function slider(controls: Controls, player: number) {
  const pad = controllerOf(controls, player)
  return hands(controls, player).map(hand => keyboard.slider(controls.held, hand)).find(Boolean) || (pad ? controller.slider(pad) : 0)
}

/** What a player does with the pedals and the steering wheel. */
export function pedals(controls: Controls, player: number) {
  const all = hands(controls, player).map(hand => keyboard.pedals(controls.held, hand)), pad = controllerOf(controls, player)
  const keys = { gas: Math.max(...all.map(({ gas }) => gas)), brake: Math.max(...all.map(({ brake }) => brake)), steer: all.find(({ steer }) => steer)?.steer ?? 0 }
  if (!pad) return keys
  const other = controller.pedals(pad)
  return { gas: Math.max(keys.gas, other.gas), brake: Math.max(keys.brake, other.brake), steer: keys.steer || other.steer }
}

/** Lets a player feel a hit, if they use a controller. before and now: how hard the car was hitting something. Only a new hit counts. */
export function feelHit(controls: Controls, player: number, before: number, now: number) {
  if (now < before + vibration.SOFTEST) return
  const pad = controllerOf(controls, player)
  if (pad) vibration.shake(pad, now)
}

/** True once for every press. */
export function tapped(controls: Controls, name: string) {
  const at = controls.taps.indexOf(name)
  if (at >= 0) controls.taps.splice(at, 1)
  return at >= 0
}

/** Which of the four choices a player pressed, or null. */
export function choice(controls: Controls, player: number) {
  for (let i = 0; i < controller.CHOICES.length; i++) if (hands(controls, player).some(hand => tapped(controls, keyboard.KEYS[hand].choices[i])) || tapped(controls, 'controller' + player + ':' + controller.CHOICES[i])) return i
  return null
}

/** Did a player just press the button to use an item? */
export const itemTapped = (controls: Controls, player: number) =>
  [...hands(controls, player).map(hand => keyboard.KEYS[hand].item), 'controller' + player + ':' + controller.BUTTON.rb, 'controller' + player + ':' + controller.BUTTON.lb].filter(name => tapped(controls, name)).length > 0

/** Did a player just say that they are ready? */
export const readyTapped = (controls: Controls, player: number) =>
  [...hands(controls, player).map(hand => keyboard.KEYS[hand].item), 'controller' + player + ':' + controller.BUTTON.a].filter(name => tapped(controls, name)).length > 0

// Any player can use the menus.
const anyTapped = (controls: Controls, ...buttons: number[]) => controls.seats.some((_, player) => buttons.some(button => tapped(controls, 'controller' + player + ':' + button)))
/** The menu button on any controller. */
export const menuTapped = (controls: Controls) => anyTapped(controls, controller.BUTTON.menu)

/** How someone moves through a menu, with a stick or the arrows. x: 1 is right, y: 1 is down. press: A or Enter. */
export function menuMove(controls: Controls) {
  const { BUTTON, STICK } = controller, on = (key: string, ...buttons: number[]) => Number(tapped(controls, key) || anyTapped(controls, ...buttons))
  return {
    x: on('ArrowRight', BUTTON.right, STICK.right) - on('ArrowLeft', BUTTON.left, STICK.left),
    y: on('ArrowDown', BUTTON.down, STICK.down) - on('ArrowUp', BUTTON.up, STICK.up),
    press: tapped(controls, 'Enter') || anyTapped(controls, BUTTON.a),
  }
}
export const forgetTaps = (controls: Controls) => { controls.taps.length = 0 }
