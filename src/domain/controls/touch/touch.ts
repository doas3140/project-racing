import * as math from '../../math/api.ts'

/**
 * fingers: what each finger holds. steer: where the thumb is on the steering pad, from -1 to 1.
 * ownGas: the car goes without a gas button. upright: the phone is not sideways, so the game waits.
 */
export type Touch = { fingers: Record<number, string>, steer: number, ownGas: boolean, upright: boolean }
export const create = (): Touch => ({ fingers: {}, steer: 0, ownGas: true, upright: false })

/** A phone or a tablet: a finger is the main way to point at things. A laptop with a touchscreen has a mouse too, so it is not one. */
export const isPhone = () => navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches

/** In the middle the thumb does nothing, and at REACH of the pad it steers fully. */
const MIDDLE = 0.12, REACH = 0.8
/** From -1 to 1. x, left and width: the finger and the pad on the screen. */
export function steerAt(x: number, left: number, width: number) {
  const out = (x - left - width / 2) / (width / 2)
  return Math.sign(out) * math.clamp((Math.abs(out) - MIDDLE) / (REACH - MIDDLE))
}

const holds = (touch: Touch, name: string) => Object.values(touch.fingers).includes(name)
export function pedals(touch: Touch) {
  const brake = holds(touch, 'brake') ? 1 : 0
  return { gas: !brake && (touch.ownGas || holds(touch, 'gas')) ? 1 : 0, brake, steer: holds(touch, 'steer') ? touch.steer : 0 }
}
export const slider = (touch: Touch) => Number(holds(touch, 'more')) - Number(holds(touch, 'less'))

/** Everything on the screen with a data-touch name is a button. tap: gets the name of each new press. Returns a function that stops it. */
export function listen(touch: Touch, tap: (name: string) => void) {
  const follow = (event: PointerEvent) => {
    if (touch.fingers[event.pointerId] !== 'steer') return
    const box = document.querySelector('[data-touch=steer]')?.getBoundingClientRect()
    if (box?.width) touch.steer = steerAt(event.clientX, box.left, box.width)
  }
  const press = (event: PointerEvent) => {
    const name = (event.target as Element).closest?.<HTMLElement>('[data-touch]')?.dataset.touch
    if (!name) return
    if (name === 'steer') for (const [finger, held] of Object.entries(touch.fingers)) if (held === name) delete touch.fingers[Number(finger)]      // One thumb steers
    touch.fingers[event.pointerId] = name
    follow(event)
    tap(name)
  }
  const release = (event: PointerEvent) => { delete touch.fingers[event.pointerId] }
  const forget = () => { touch.fingers = {} }
  const turn = () => { touch.upright = innerHeight > innerWidth }
  const noMenu = (event: Event) => event.preventDefault()                    // A long press must not open a menu
  addEventListener('pointerdown', press); addEventListener('pointermove', follow); addEventListener('pointerup', release); addEventListener('pointercancel', release)
  addEventListener('blur', forget); addEventListener('resize', turn); addEventListener('contextmenu', noMenu)
  forget(); turn()
  return () => {
    removeEventListener('pointerdown', press); removeEventListener('pointermove', follow); removeEventListener('pointerup', release); removeEventListener('pointercancel', release)
    removeEventListener('blur', forget); removeEventListener('resize', turn); removeEventListener('contextmenu', noMenu)
  }
}
