import './screen.css'
import * as THREE from 'three'
import * as winds from '../../conditions/weather/wind/api.ts'
import * as weathers from '../../conditions/weather/api.ts'
import * as drivers from '../../driver/api.ts'
import * as cars from '../../driving-physics/car/api.ts'
import type { Button } from '../../game/buttons.ts'
import type { State } from '../../game/state.ts'
import type { Track } from '../../map/api.ts'
import * as games from '../../games/api.ts'
import * as math from '../../math/api.ts'
import * as itemModels from '../../race/items/model/api.ts'
import * as podiums from '../../race/podium/api.ts'
import * as trafficModel from '../../race/traffic/model/api.ts'
import * as style from '../art-style/cartoon-kart/api.ts'
import * as cameras from '../camera/api.ts'
import type { Quality } from '../quality/quality.ts'
import * as conditionsBar from './conditions-bar/api.ts'
import * as briefings from './briefing/api.ts'
import * as duelPanel from './duel-panel/api.ts'
import * as emergencySign from './emergency-sign/api.ts'
import * as fpsCounter from './fps-counter/api.ts'
import * as menus from './menu/api.ts'
import * as miniMap from './mini-map/api.ts'
import * as navigation from './navigation/api.ts'
import * as playerPanel from './player-panel/api.ts'
import * as qualifyingBoard from './qualifying-board/api.ts'
import * as resultsScreen from './results/api.ts'
import * as touchButtons from './touch-buttons/api.ts'
import * as turnGauge from './turn-gauge/api.ts'

/** Builds everything you see. It only reads the state of the game and never changes it. */
export function createScreen(track: Track, name: games.SeriesName, press: (button: Button) => void, quality: Quality) {
  const { car: kind, map } = games.SERIES[name], { VIEW } = games.KINDS[kind]
  const root = document.createElement('div')
  root.className = 'screen'
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.02
  const split = document.createElement('div')
  split.className = 'split'
  const bar = conditionsBar.createConditionsBar(), panels = [0, 1].map(playerPanel.createPlayerPanel), menu = menus.createMenu(), pause = menus.createPause(), results = resultsScreen.createResults()
  const fps = fpsCounter.createFpsCounter(), race = document.createElement('div'), maps = panels.map((panel, i) => miniMap.createMiniMap(track, i))
  panels.forEach((panel, i) => panel.root.append(maps[i].root))
  // Where the weather never changes, the signs are more useful than the weather
  const signs = games.EMERGENCIES[name] ? panels.map((panel, i) => { const sign = emergencySign.createEmergencySign(track, name, i); panel.root.append(sign.root); return sign }) : []
  const guides = games.SERIES[name].navigation ? panels.map((panel, i) => { const guide = navigation.createNavigation(track, i); panel.root.append(guide.root); return guide }) : []
  const gauges = games.LANE_STEERING[name] ? panels.map((panel, i) => { const gauge = turnGauge.createTurnGauge(track, i); panel.root.append(gauge.root); return gauge }) : []
  const duels = games.DUELS[name] ? panels.map((panel, i) => { const duel = duelPanel.createDuelPanel(track, i); panel.root.append(duel.root); return duel }) : []
  const cards = games.BRIEFING[name] ? panels.map((panel, i) => { const card = briefings.createBriefing(i); panel.root.append(card.root); return card }) : []
  const board = qualifyingBoard.createQualifyingBoard()
  bar.root.hidden = signs.length > 0 || games.SERIES[name].climate === 'steady'
  const thumbs = touchButtons.createTouchButtons(), turnPhone = document.createElement('div')
  turnPhone.className = 'turn-phone'; turnPhone.innerHTML = '<i></i>Turn your phone sideways'
  race.append(...panels.map(panel => panel.root), split, bar.root, thumbs.root, board.root)
  root.append(renderer.domElement, race, menu.root, pause.root, results.root, fps.root)
  const shade = document.createElement('div')                                // A dark glass over everything, for bright TVs
  shade.className = 'shade'
  root.append(shade, turnPhone)
  document.body.append(root)
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-press]')]
  root.addEventListener('click', event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-press]')
    if (!button) return
    button.blur()                                                            // The space bar and Enter must not press it again
    press(button.dataset.press as Button)
    if (root.dataset.touch === 'true' && button.classList.contains('play') && !document.fullscreenElement) fillPhone()
  })

  const scene = new THREE.Scene(), environment = new THREE.PMREMGenerator(renderer)
  scene.environment = environment.fromScene(weathers.createReflections(), 0.02).texture
  environment.dispose()
  const sky = weathers.createSky(scene, quality), land = games.MAPS[map].createLand(track, quality.nature), puffs = cars.createPuffs()
  const field = games.FIELD[name]?.createField()
  if (field) scene.add(field.root)
  const toys = games.RIVALS[name]?.createRivals()
  if (toys) scene.add(toys.root)
  const traffic = games.SERIES[name].traffic ? trafficModel.createTraffic(kind) : null
  const podium = podiums.createPodium(track, playerPanel.PLAYER_COLORS)
  const items = itemModels.createItems(track), emergencies = games.EMERGENCIES[name]?.createModel(track)
  scene.add(land.root, puffs.root, podium.root, items.root)
  if (traffic) scene.add(traffic.root)
  if (emergencies) scene.add(emergencies.root)
  const karts = playerPanel.PLAYER_COLORS.map((color, i) => {
    const model = cars.createModel(color, kind, i + 1), light = new THREE.SpotLight('#ffe9c0', 0, 75, 0.5, 0.7, 1.3)
    light.position.set(0, 1.1, 1.3); light.target.position.set(0, 0, 14)
    model.root.add(light, light.target)
    scene.add(model.root)
    return { model, light, driver: null as drivers.Driver | null, animal: null as drivers.Model | null }
  })
  const models = games.RACE_MODELS[name]?.(track, playerPanel.PLAYER_COLORS, karts)
  if (models) scene.add(models.root)
  const chase = [0, 1].map(() => cameras.createChaseCamera(VIEW, track.ground)), front = new THREE.PerspectiveCamera(42, 1, 0.1, 2400), focus = new THREE.Vector3(), size = new THREE.Vector2()

  chase.forEach(({ camera }, i) => itemModels.seeOtherParachute(camera, i))

  // The whole page goes full screen, so it stays that way when new code replaces the game.
  const fullScreen = pause.root.querySelector<HTMLElement>('[data-press=fullScreen]')!
  const nameFullScreen = () => { fullScreen.textContent = document.fullscreenElement ? 'Leave full screen' : 'Full screen' }
  async function toggleFullScreen() {
    try { await (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()) }
    catch { fullScreen.textContent = 'Press F11 on the keyboard' }           // Some browsers only allow it with a mouse or keyboard
  }
  // On a phone the bars of the browser take a lot of room. An iPhone may not allow this, and then the game just goes on
  async function fillPhone() {
    try { await document.documentElement.requestFullscreen(); await (window.screen.orientation as ScreenOrientation & { lock?: (way: string) => Promise<void> }).lock?.('landscape') } catch {}
  }
  document.addEventListener('fullscreenchange', nameFullScreen)
  nameFullScreen()
  fullScreen.hidden = !document.fullscreenEnabled                            // Some phones cannot do it

  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, quality.sharpness))
    renderer.setSize(innerWidth, innerHeight, false)
  }
  addEventListener('resize', resize)
  resize()

  function view(camera: THREE.PerspectiveCamera, left: number, width: number, velocity: { x: number, z: number }, fogLights = false) {
    renderer.getSize(size)
    const x = Math.round(size.x * left), w = Math.round(size.x * width)
    camera.aspect = w / size.y
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    sky.look(camera.position, focus, velocity, fogLights)
    renderer.setViewport(x, 0, w, size.y); renderer.setScissor(x, 0, w, size.y); renderer.setScissorTest(true)
    renderer.render(scene, camera)
  }

  function draw(state: State, seconds: number, dt: number) {
    fps.count(seconds)
    root.dataset.touch = String(!!state.controls.touch)
    const { players, conditions, phase } = state, racing = phase === 'countdown' || phase === 'race', moving = racing && !state.paused, time = moving ? dt : 0
    const flow = winds.airflow(conditions.weather.wind, conditions.weather.windDirection, seconds)
    const darkness = sky.update(conditions.weather, seconds, state.paused ? 0 : dt)
    land.update({ ...conditions.road, darkness })
    // The game moves in whole steps. This adds the small rest, so movement is smooth on every screen.
    const rest = moving ? state.leftover : 0
    const shown = players.map(({ car }) => ({ ...car, x: car.x + car.vx * rest, y: track.ground ? car.y + car.vy * rest : 0, z: car.z + car.vz * rest, heading: car.heading + car.turn * rest }))
    karts.forEach((kart, i) => {
      const car = shown[i], player = players[i]
      if (kart.driver !== player.driver) {
        if (kart.animal) kart.model.seat.remove(kart.animal.root)
        kart.driver = player.driver
        kart.animal = drivers.createModel(player.driver)
        kart.model.seat.add(kart.animal.root)
      }
      kart.model.root.position.set(car.x, 0, car.z)
      kart.model.root.rotation.y = car.heading
      kart.model.animate(car, { changing: !models && player.pit.changing > 0, braking: car.push < -3, night: darkness, seconds, dt })
      kart.light.intensity = car.wrecked > 0 ? 0 : Math.max(0, darkness - 0.25, car.fogLights ? 1.6 : 0) * 260
      // Animals look at each other when they are close
      const other = shown[1 - i], angle = math.wrapAngle(Math.atan2(other.x - car.x, other.z - car.z) - car.heading), close = Math.hypot(other.x - car.x, other.z - car.z) < 11 && Math.abs(angle) < 2
      const fx = Math.sin(car.heading), fz = Math.cos(car.heading)
      kart.animal!.animate({
        steer: car.steer, look: phase === 'menu' ? Math.sin(seconds * 0.6 + i * 2) * 0.45 : close && Math.sin(seconds * 0.8 + i) > 0 ? angle : null,
        air: car.speed - flow.x * fx - flow.z * fz, side: (flow.x * fz - flow.z * fx), seconds, dt,
      })
    })
    models?.update(state, games.raceLaps(state), racing)
    traffic?.update(state.traffic, rest, { night: darkness, seconds, dt })
    if (field) { field.root.visible = phase !== 'results' && !state.qualifying; field.update(state.field.map(({ car }) => car), rest, { night: darkness, seconds, dt }) }
    if (toys) { toys.root.visible = phase !== 'results'; toys.update(state.rivals, rest, { night: darkness, seconds, dt }) }
    puffs.update([...players, ...state.traffic, ...(state.qualifying ? [] : state.field), ...state.rivals].map(({ car }) => car), conditions.road.wetness, conditions.road.snow, time)

    race.hidden = !racing
    menu.root.hidden = phase !== 'menu'
    shade.style.opacity = String(1 - state.brightness)
    pause.update(state)
    pause.root.hidden = !(racing && state.paused)
    results.root.hidden = phase !== 'results'
    const party = phase === 'results'
    items.root.visible = racing && !!games.SERIES[name].boxes
    if (items.root.visible) items.update(state, shown, seconds)
    emergencies?.update(state.emergencies, { night: darkness, seconds, dt: time }, rest)
    if (emergencies && !racing) emergencies.root.visible = false
    podium.root.visible = fps.root.hidden = party
    puffs.root.visible = !party
    for (const { model } of karts) model.root.visible = !party
    if (traffic) traffic.root.visible = !party
    for (const button of buttons) button.classList.toggle('selected', button.dataset.press === state.selected)
    if (phase === 'menu') {
      menu.update(state)
      cameras.showGrid(front, shown, VIEW, seconds)
      focus.set(shown[0].x, shown[0].y, shown[0].z)
      return view(front, 0, 1, { x: 0, z: 0 })
    }
    if (party) {
      results.update(state)
      podium.update(state, seconds, dt)
      podium.look(front, focus, seconds)
      return view(front, 0, 1, { x: 0, z: 0 })
    }
    bar.update(conditions)
    board.update(state)
    thumbs.update(state)
    // Alone, you get the whole screen
    const views = state.controls.alone && !state.watch ? 1 : 2
    split.hidden = views === 1
    panels.forEach(({ root }, i) => { root.hidden = i >= views; root.dataset.whole = String(views === 1) })
    chase.slice(0, views).forEach(({ camera, follow }, i) => {
      // Back behind the car just before it leaves
      follow(shown[i], seconds, state.paused ? 0 : dt, !!models && players[i].pit.lane?.step === 'standing' && players[i].pit.changing > 0.5)
      // Everybody is alone on the track in the qualifying lap
      if (state.qualifying) karts.forEach(({ model }, who) => { model.root.visible = who === i })
      focus.set(shown[i].x + Math.sin(shown[i].heading) * 24, shown[i].y, shown[i].z + Math.cos(shown[i].heading) * 24)
      view(camera, i / views, 1 / views, { x: shown[i].vx, z: shown[i].vz }, shown[i].fogLights)
      panels[i].update(state)
      maps[i].update(state)
      signs[i]?.update(state)
      guides[i]?.update(state)
      gauges[i]?.update(state)
      duels[i]?.update(state)
      cards[i]?.update(state)
    })
  }
  function dispose() {
    removeEventListener('resize', resize)
    document.removeEventListener('fullscreenchange', nameFullScreen)
    style.dispose(scene)
    renderer.dispose()
    renderer.forceContextLoss()
    root.remove()
  }
  return { draw, dispose, toggleFullScreen, scene, renderer }
}
