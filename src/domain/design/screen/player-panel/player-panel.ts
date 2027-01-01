import './player-panel.css'
import * as style from '../../art-style/cartoon-kart/api.ts'
import * as drivers from '../../../driver/api.ts'
import * as tires from '../../../driving-physics/car/tires/api.ts'
import { racers as everyRacer, type State } from '../../../game/state.ts'
import * as controls from '../../../controls/api.ts'
import type * as items from '../../../race/items/api.ts'
import * as pitStop from '../../../race/pit-stop/api.ts'
import * as race from '../../../race/api.ts'
import * as games from '../../../games/api.ts'

const ICONS: Record<items.Item, string> = {
  oil: '<path d="M32 8C32 8 14 29 14 41a18 18 0 0 0 36 0C50 29 32 8 32 8Z" fill="#23202d"/><path d="M23 41a9 9 0 0 0 8 9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
  shield: '<path d="M32 7 53 14V31C53 45 43 54 32 58 21 54 11 45 11 31V14Z" fill="#2f9df4" stroke="#1f2740" stroke-width="4"/><path d="M32 14V51C24 47 18 41 18 31V19Z" fill="#a9dcff"/>',
  repair: '<path d="M44 8a14 14 0 0 0-15 19L9 47a6 6 0 0 0 8 8l20-20A14 14 0 0 0 56 20l-8 8-8-4-4-8Z" fill="#2fae5b" stroke="#1f2740" stroke-width="4" stroke-linejoin="round"/>',
  parachute: '<path d="M8 30 30 56h4L56 30M24 30l7 26M40 30l-7 26" fill="none" stroke="#1f2740" stroke-width="3"/><path d="M6 31a26 26 0 0 1 52 0Z" fill="#e02a1c" stroke="#1f2740" stroke-width="4" stroke-linejoin="round"/><path d="M23 31c0-13 4-22 9-25 5 3 9 12 9 25Z" fill="#fff3d6"/>',
  rocket: '<path d="M25 44h14l-7 15Z" fill="#ff8a1c"/><path d="M19 32 9 48l12-3ZM45 32 55 48 43 45Z" fill="#1f2740"/><path d="M32 4C22 14 20 28 23 45H41C44 28 42 14 32 4Z" fill="#e02a1c" stroke="#1f2740" stroke-width="3"/><circle cx="32" cy="24" r="5.5" fill="#fff" stroke="#1f2740" stroke-width="3"/>',
}
const ITEM_KEYS = ['Space', 'Enter']

export const PLAYER_COLORS = [style.COLORS.red, style.COLORS.blue]
const TITLES: Record<pitStop.Choice, string> = { dry: 'Dry', snow: 'Snow', wet: 'Wet', lights: 'Lights', repair: 'Repair', push: 'Full speed', careful: 'Careful', inside: 'Inside', outside: 'Outside' }
const GOOD_FOR: Record<pitStop.Choice, string> = { dry: 'Dry road', snow: 'Spikes', wet: 'Wet road', lights: 'See further', repair: 'Like new', push: 'More power', careful: 'Cannot spin', inside: 'Shorter way', outside: 'More power' }
const NAMES: Record<tires.Tire, string> = { dry: 'Dry tires', wet: 'Wet tires', snow: 'Snow tires' }
const COLORS: Record<pitStop.Choice, string> = { ...tires.TIRE_COLORS, lights: '#ffd21f', repair: '#2fae5b', push: '#e02a1c', careful: '#3b94f0', inside: '#ffb400', outside: '#8a5cf0' }
const KEY_NAMES = [['1', '2', '3', '4'], ['7', '8', '9', '0']], BUTTON_NAMES = ['X', 'Y', 'B', 'A'], SLIDER_KEYS = [['Q', 'E'], [',', '.']]

const STAGE_SECONDS = 4

/** Everything on one player's half: place, lap, times, speed, tires and the choice at the end of a lap. */
export function createPlayerPanel(player: number) {
  const root = document.createElement('div')
  root.className = 'player-panel'
  root.innerHTML = '<div class="who"><div class="face"></div><span class="place"></span></div><div class="laps"><strong></strong><div class="lap-time"></div><div class="last"></div><div class="stage"></div></div>'
    + '<div class="item"><svg viewBox="0 0 64 64"></svg><kbd></kbd></div><div class="notice" role="status"></div><div class="big"></div><div class="damage"><span>Damage</span><div><i></i></div></div><div class="tire"><i></i><span></span></div><div class="plan" hidden><i></i><span></span></div><div class="autopilot"><span>Autopilot <b></b></span><div class="rail"><i></i><u></u></div><small><kbd data-touch="less"></kbd> less <em></em> more <kbd data-touch="more"></kbd></small></div><div class="speed"><strong></strong> km/h</div>'
    + '<div class="choice"><h2>Choose one <span class="cost"></span> <b></b></h2><div class="options">' + pitStop.CHOICES.map(tire => '<div data-tire="' + tire + '" style="--tire:' + COLORS[tire] + '"><kbd></kbd><i></i><strong>' + TITLES[tire] + '</strong><span>' + GOOD_FOR[tire] + '</span></div>').join('') + '</div></div>'
  const find = (selector: string) => root.querySelector(selector) as HTMLElement
  const face = find('.face'), place = find('.place'), lap = find('.laps strong'), time = find('.lap-time'), last = find('.last'), stage = find('.stage'), notice = find('.notice'), big = find('.big'), tire = find('.tire'), tireName = find('.tire span'), speed = find('.speed strong'), choice = find('.choice'), left = find('.choice b'), cost = find('.cost')
  const options = [...root.querySelectorAll<HTMLElement>('.options > div')]
  const autopilot = find('.autopilot'), help = find('.autopilot b'), helpKeys = [...root.querySelectorAll<HTMLElement>('.autopilot kbd')]
  const item = find('.item'), icon = find('.item svg'), itemKey = find('.item kbd')
  const damage = find('.damage'), plan = find('.plan'), planName = find('.plan span')
  let driver = ''
  const text = (element: HTMLElement, value: string) => { if (element.textContent !== value) element.textContent = value }
  function update(state: State) {
    const { car, racer, pit } = state.players[player], position = race.order(everyRacer(state)).indexOf(player) + 1
    if (driver !== state.players[player].driver) { driver = state.players[player].driver; face.innerHTML = drivers.face(state.players[player].driver, PLAYER_COLORS[player]) }
    const device = controls.using(state.controls, player)
    const { holding, rocket, shield } = state.players[player].pocket, working = rocket > 0 ? 'rocket' : shield > 0 ? 'shield' : null, shownItem = holding ?? working
    if (item.dataset.item !== (shownItem ?? '')) { item.dataset.item = shownItem ?? ''; icon.innerHTML = shownItem ? ICONS[shownItem] : '' }
    item.dataset.ready = String(!!holding); text(itemKey, holding && !state.computers[player] ? { keyboard: ITEM_KEYS[player], controller: 'RB', touch: '' }[device] : '')
    const planned = games.laps(state.series, state.totalLaps), laps = games.raceLaps(state), { overtime } = state.emergencies, emergencies = games.EMERGENCIES[state.series], usual = games.SERIES[state.series].choices, choices = emergencies?.choices(state.emergencies, usual) ?? usual
    tire.hidden = car.kind === 'kart'
    item.hidden = !games.SERIES[state.series].boxes
    text(place, state.qualifying ? '' : position + '.')
    text(lap, state.qualifying ? 'Qualifying' : games.lapWord(state.series) + ' ' + race.lap(racer, laps) + '/' + laps)
    text(time, race.showTime(racer.finished !== null ? racer.finished : state.phase === 'race' ? state.seconds - racer.lapStart : 0))
    const previous = racer.laps.at(-1)
    text(last, previous === undefined ? '' : 'Last ' + race.showTime(previous) + (racer.laps.length > 1 ? '  Best ' + race.showTime(race.bestLap(racer)) : ''))
    const stages = games.STAGES[state.series], racers = state.players.map(p => p.racer), part = stages?.now(Math.max(...racers.map(({ laps }) => laps.length)), planned, overtime)
    text(stage, !part || !part.left ? '' : (overtime ? 'Overtime: ' : 'Stage ' + part.stage + ' of ' + stages!.COUNT + ': ') + (part.left === 1 ? 'last lap' : part.left + ' laps left'))
    // The points are on the screen for a moment after a stage
    const over = stages?.over(racers, planned) ?? [], ended = over.at(-1), won = ended?.winner === player
    const stageOver = ended && state.seconds - ended.seconds < STAGE_SECONDS ? (won ? 'You win stage ' : 'Second in stage ') + over.length + '! +' + stages!.POINTS[won ? 0 : 1] + ' points' : ''
    text(speed, String(Math.round(Math.abs(car.speed) * 3.6)))
    text(tireName, (car.kind === 'truck' ? 'Sand tires' : NAMES[car.tire]) + (car.fogLights ? ' + lights' : '')); tire.style.setProperty('--tire', tires.TIRE_COLORS[car.tire])
    const wear = games.TIRE_WEAR[state.series], lapsLeft = wear ? wear.lapsLeft(car) : 0, old = !!wear?.almostGone(car) && !pit.lane && racer.finished === null && racer.laps.length + 1 < laps
    const burst = !!wear?.isBurst(car) && racer.finished === null
    tire.dataset.wear = String(!!wear)
    if (wear) { text(tireName, lapsLeft > 0 ? 'Tires: ' + lapsLeft.toFixed(1) + ' laps' : 'Tire burst!'); tire.style.setProperty('--life', Math.round(Math.max(0, 1 - car.wear) * 100) + '%'); tire.style.setProperty('--tire', car.wear > 0.78 ? '#e02a1c' : car.wear > 0.5 ? '#ffb400' : '#2fae5b') }
    plan.hidden = !pit.plan
    if (pit.plan) { text(planName, TITLES[pit.plan]); plan.style.setProperty('--tire', COLORS[pit.plan]) }
    damage.hidden = car.damage === 0; damage.style.setProperty('--share', Math.round(car.damage * 100) + '%'); damage.dataset.bad = String(car.damage > 0.65)
    autopilot.hidden = !!state.computers[player] || !!games.LANE_STEERING[state.series] || !!games.DUELS[state.series]
    const percent = Math.round(state.players[player].autopilot * 100), hands = { keyboard: SLIDER_KEYS[player], controller: ['R ◀', '▶ R'], touch: ['−', '+'] }[device]
    text(help, percent ? percent + '%' : 'off'); autopilot.style.setProperty('--share', percent + '%'); const { least, most } = games.autopilotLimits(state.series); autopilot.style.setProperty('--least', least * 100 + '%'); autopilot.style.setProperty('--most', most * 100 + '%'); helpKeys.forEach((key, i) => text(key, hands[i]))
    const since = state.seconds, go = state.phase === 'race' && since < 1.1
    text(big, state.briefing ? '' : state.phase === 'countdown' ? String(Math.ceil(state.countdown)) : go ? 'GO!' : racer.finished !== null ? state.qualifying ? state.qualifying.board === null ? 'Lap done!' : '' : 'Finished!' : '')
    big.dataset.size = racer.finished !== null ? 'small' : ''
    if (state.phase === 'countdown') big.style.scale = String(1 + 0.35 * (state.countdown - Math.floor(state.countdown)))
    else big.style.scale = '1'
    text(notice, state.controls.lost === player ? 'Controller lost. Use the ' + (device === 'touch' ? 'screen' : 'keyboard') + ', or press a button on it.' : car.wrecked > 0 ? 'Boom! Back in ' + Math.ceil(car.wrecked) : car.burning > 0 ? 'Your car is on fire!' : pit.changing > 0 ? (pit.next === 'lights' ? 'Adding lights…' : pit.next === 'repair' ? 'Repairing…' : pit.next === 'service' ? 'New tires and repair…' : 'Changing tires…') + (pit.lane ? ' ' + Math.ceil(pit.changing) : '') : pit.lane?.step === 'in' ? 'To the pit stop…' : car.spinning > 0 ? 'Crash!' : state.players[player].pocket.parachute > 0 ? 'Parachute! It slows you down' : burst ? 'Tire burst! Slowly to the pits' : car.cheer > 0 ? 'Nice hit!' : racer.wrongWay > 1 ? 'Wrong way!' : stageOver ? stageOver : pit.near ? 'Pit stop: keep right' : old ? 'Tires burst soon! Go to the pits' : car.slipstream > 0.45 && !games.DUELS[state.series] ? 'Slipstream!' : '')
    const low = notice.textContent!.startsWith('Tires burst') || (!!stageOver && notice.textContent === stageOver)
    notice.dataset.small = String(notice.textContent === 'Slipstream!' || low)
    notice.dataset.low = String(low)
    choice.dataset.open = String(pit.choosing > 0)
    if (pit.choosing > 0) {
      const keys = { keyboard: KEY_NAMES[player], controller: BUTTON_NAMES, touch: ['', '', '', ''] }[device]
      text(cost, emergencies ? state.emergencies.paceCar ? 'Your side for the restart' : 'How do you get past it?' : pit.lane ? 'The crew needs ' + pitStop.STAND_SECONDS + ' seconds' : 'Changing costs a little speed')
      text(left, String(Math.ceil(pit.choosing)))
      options.forEach(option => { const i = choices.indexOf(option.dataset.tire as pitStop.Choice); option.hidden = i < 0; if (i < 0) return; option.dataset.touch = 'choice' + i; text(option.querySelector('kbd')!, keys[i]); option.dataset.now = String(option.dataset.tire === 'repair' ? false : option.dataset.tire === 'lights' ? car.fogLights : option.dataset.tire === car.tire) })
    }
  }
  return { root, update }
}
