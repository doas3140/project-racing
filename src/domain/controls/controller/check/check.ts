import * as controller from '../api.ts'

// Where every button is drawn: number, name, x, y, size
const BUTTONS: [number, string, number, number, number][] = [
  [3, 'Y', 300, 92, 17], [0, 'A', 300, 164, 17], [2, 'X', 264, 128, 17], [1, 'B', 336, 128, 17],
  [8, 'View', 178, 128, 11], [9, 'Menu', 222, 128, 11], [16, 'Xbox', 200, 84, 15],
  [12, '▲', 150, 178, 13], [13, '▼', 150, 230, 13], [14, '◀', 124, 204, 13], [15, '▶', 176, 204, 13],
]
const STICKS: [number, number, number, number][] = [[0, 100, 128, 10], [2, 250, 204, 11]]          // first axis, x, y, button when pressed in
const TOP: [number, string, number][] = [[6, 'LT', 58], [4, 'LB', 122], [5, 'RB', 222], [7, 'RT', 286]]
const PEDALS = [['steer', 'Steer'], ['gas', 'Gas'], ['brake', 'Brake']] as const

function createCard(place: number) {
  const root = document.createElement('section')
  root.innerHTML = `<h2>Controller ${place + 1}</h2><p class="name"></p>
    <svg viewBox="0 0 400 290" role="img" aria-label="Controller ${place + 1}, pressed buttons light up">
      ${TOP.map(([n, name, x]) => `<g data-button="${n}"><rect x="${x}" y="8" width="56" height="26" rx="9"/><rect class="fill" x="${x}" y="8" width="0" height="26" rx="9"/><text x="${x + 28}" y="26">${name}</text></g>`).join('')}
      <path class="body" d="M92 48H308C362 48 384 118 392 206C398 270 352 290 318 252L296 240H104L82 252C48 290 2 270 8 206C16 118 38 48 92 48Z"/>
      ${STICKS.map(([, x, y, n]) => `<circle class="well" cx="${x}" cy="${y}" r="31"/><g data-button="${n}" class="stick"><circle cx="${x}" cy="${y}" r="19"/></g>`).join('')}
      ${BUTTONS.map(([n, name, x, y, r]) => `<g data-button="${n}"><circle cx="${x}" cy="${y}" r="${r}"/>${r > 12 && n !== 16 ? `<text x="${x}" y="${y + 5}">${name}</text>` : ''}<title>${name}</title></g>`).join('')}
    </svg>
    <h3>What the game gets</h3>
    ${PEDALS.map(([key, name]) => `<div class="bar"><span>${name}</span><div><i data-pedal="${key}"></i></div><b data-value="${key}"></b></div>`).join('')}
    <button type="button">Shake it</button>`
  const name = root.querySelector('.name')!, shake = root.querySelector('button')!, sticks = [...root.querySelectorAll<SVGGElement>('.stick')]
  let current: Gamepad | undefined
  shake.onclick = () => current?.vibrationActuator?.playEffect('dual-rumble', { duration: 500, strongMagnitude: 0.8, weakMagnitude: 0.8 })
  function update(pad: Gamepad | undefined) {
    current = pad
    root.dataset.connected = String(!!pad)
    shake.disabled = !pad?.vibrationActuator
    name.textContent = !pad ? 'Not seen yet. Turn it on and press any button.' : pad.mapping === 'standard' ? 'Works' : 'Seen, but the browser does not know its buttons, so some may be mixed up'
    for (const group of root.querySelectorAll<SVGGElement>('[data-button]')) {
      const value = pad?.buttons[Number(group.dataset.button)]?.value ?? 0
      group.dataset.down = String(value > 0.05)
      group.querySelector('.fill')?.setAttribute('width', String(value * 56))
    }
    STICKS.forEach(([axis], i) => sticks[i].setAttribute('transform', `translate(${(pad?.axes[axis] ?? 0) * 13} ${(pad?.axes[axis + 1] ?? 0) * 13})`))
    const pedals = pad ? controller.pedals(pad) : { steer: 0, gas: 0, brake: 0 }
    for (const [key] of PEDALS) {
      const bar = root.querySelector<HTMLElement>(`[data-pedal=${key}]`)!, value = pedals[key]
      bar.style.left = key === 'steer' ? 50 + Math.min(0, value) * 50 + '%' : '0'
      bar.style.width = Math.abs(value) * (key === 'steer' ? 50 : 100) + '%'
      root.querySelector(`[data-value=${key}]`)!.textContent = String(Math.round(value * 100))
    }
  }
  return { root, update }
}

const cards = [0, 1].map(createCard), status = document.querySelector('#status')!
document.querySelector('#cards')!.append(...cards.map(card => card.root))
let frame = requestAnimationFrame(look)
function look() {
  frame = requestAnimationFrame(look)
  const pads = controller.connected(), text = pads.length === 0 ? 'No controller seen yet. Click this page, then press any button on each controller.' : pads.length === 1 ? '1 controller works. Press any button on the other one.' : 'Both controllers work!'
  if (status.textContent !== text) status.textContent = text
  cards.forEach((card, i) => card.update(pads[i]))
}

import.meta.hot?.accept()
import.meta.hot?.dispose(() => { cancelAnimationFrame(frame); for (const card of cards) card.root.remove() })
