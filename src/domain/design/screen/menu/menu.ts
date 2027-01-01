import './menu.css'
import * as drivers from '../../../driver/api.ts'
import type { Button } from '../../../game/buttons.ts'
import type { State } from '../../../game/state.ts'
import * as games from '../../../games/api.ts'
import { PLAYER_COLORS } from '../player-panel/api.ts'

const KEYS = [['W', 'A', 'S', 'D'], ['↑', '←', '↓', '→']]
const LAPS = [5, 10]

/** One button of a menu. The screen finds out by its name what was pressed, and which one is selected. */
export const button = (name: Button, text: string, look = '') => '<button type="button" data-press="' + name + '" class="' + look + '">' + text + '</button>'
/** How to use a menu with a controller. */
export const HINT = '<p class="hint"><kbd class="a">A</kbd> Press <kbd>Stick</kbd> Move</p>'

/** The first screen: who drives what, with which controller, and how many laps. */
export function createMenu() {
  const root = document.createElement('div')
  root.className = 'menu'
  const card = (player: number) => '<section class="player" data-player="' + player + '" style="--player:' + PLAYER_COLORS[player] + '"><div class="face"></div><div><h2>Player ' + (player + 1) + '</h2><p class="driver"></p></div>'
    + '<div class="keys" aria-label="Keys to drive">' + KEYS[player].map(key => '<kbd>' + key + '</kbd>').join('') + '</div><div class="triggers"><span><kbd>RT</kbd> Gas</span><span><kbd>LT</kbd> Brake</span></div><div class="pad"><p></p>' + button(player ? 'leave1' : 'leave0', 'Remove') + '</div></section>'
  root.innerHTML = '<h1>Project Racing</h1><div class="setup">' + card(0) + '<section class="middle">' + button('play', 'Play', 'play')
    + '<fieldset class="people"><legend>Players</legend>' + button('players1', '1') + button('players2', '2') + '</fieldset><div class="pair">' + button('championship', 'Championship') + button('watch', 'Watch') + '</div>'
    + '<fieldset class="races"><legend>Race</legend>' + games.NAMES.map(name => button(name, games.SERIES[name].title)).join('') + '</fieldset>'
    + '<fieldset class="laps-choice"><legend>Laps</legend>' + LAPS.map(count => button(count === 5 ? 'laps5' : 'laps10', String(count))).join('') + '</fieldset>'
    + button('swap', 'Swap animals') + button('controllers', 'Controllers <b></b>', 'controllers') + HINT + '</section>' + card(1) + '</div>'
  const toggle = root.querySelector<HTMLElement>('.controllers')!, lapButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-press^=laps]')], peopleButtons = [...root.querySelectorAll<HTMLButtonElement>('.people button')], raceButtons = [...root.querySelectorAll<HTMLButtonElement>('.races button')]
  toggle.role = 'switch'
  const cards = [...root.querySelectorAll<HTMLElement>('.player')].map(element => {
    const remove = element.querySelector<HTMLElement>('.pad button')!
    return { element, remove, title: element.querySelector<HTMLElement>('h2')!, face: element.querySelector<HTMLElement>('.face')!, driver: element.querySelector<HTMLElement>('.driver')!, pad: element.querySelector<HTMLElement>('.pad p')! }
  })
  let shown = ''
  function update({ players, totalLaps, series: chosen, controls: { controllersOn, seats, alone } }: State) {
    const now = JSON.stringify([players.map(p => p.driver), totalLaps, chosen, controllersOn, seats, alone])
    if (now === shown) return
    shown = now
    cards.forEach(({ element, remove, title, face, driver, pad }, player) => {
      const connected = seats[player] !== null, nextFree = seats.indexOf(null) === player
      face.innerHTML = drivers.face(players[player].driver, PLAYER_COLORS[player])
      driver.textContent = drivers.NAMES[players[player].driver]
      title.textContent = alone && player ? 'Computer' : 'Player ' + (player + 1)
      element.dataset.computer = String(alone && player === 1)
      element.dataset.connected = String(connected)
      pad.textContent = connected ? 'Controller connected. Steer with the left stick' : !controllersOn ? 'Controllers are off' : nextFree ? 'Press any button on a controller to connect it' : 'Connect player 1 first'
      remove.hidden = !connected
    })
    toggle.ariaChecked = String(controllersOn)
    toggle.querySelector('b')!.textContent = controllersOn ? 'on' : 'off'
    root.querySelector<HTMLElement>('.laps-choice')!.hidden = !!games.SERIES[chosen].parts
    peopleButtons.forEach((button, i) => { button.ariaPressed = String(alone === (i === 0)) })
    raceButtons.forEach(button => { button.ariaPressed = String(button.dataset.press === chosen) })
    lapButtons.forEach((button, i) => { button.ariaPressed = String(LAPS[i] === totalLaps); button.textContent = String(games.laps(chosen, LAPS[i])) })
  }
  return { root, update }
}

/** Shown when the game is paused. */
export function createPause() {
  const root = document.createElement('div')
  root.className = 'dialog'
  root.innerHTML = '<div><h2>Paused</h2>' + button('resume', 'Continue', 'play') + button('fullScreen', 'Full screen') + button('brightness', 'Brightness <b></b>') + button('openMenu', 'Back to menu') + HINT + '</div>'
  const brightness = root.querySelector('[data-press=brightness] b')!
  return { root, update({ brightness: now }: State) { const text = Math.round(now * 100) + '%'; if (brightness.textContent !== text) brightness.textContent = text } }
}
