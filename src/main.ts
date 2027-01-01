import * as controls from './domain/controls/api.ts'
import * as quality from './domain/design/quality/api.ts'
import * as screens from './domain/design/screen/api.ts'
import * as game from './domain/game/api.ts'
import * as games from './domain/games/api.ts'
import * as sounds from './domain/sounds/api.ts'

const SAVED = 'project-racing-state'

// Finds the game that was running before the code changed, if there is one.
function findState(fresh: game.State): game.State {
  const saved = sessionStorage.getItem(SAVED)
  sessionStorage.removeItem(SAVED)
  const old = import.meta.hot?.data.state ?? (saved && JSON.parse(saved))
  return old ? game.repair(game.keep(old, fresh)) : fresh
}

const state = findState(game.create(games.MAPS.circuit.create()))
// Add ?touch to the address to see the phone version on a computer.
if (controls.isPhone() || location.search.includes('touch')) {
  if (!state.controls.touch) state.brightness = 1                                  // The dark glass is for a bright TV
  controls.useTouch(state.controls)
}
const stopListening = controls.listen(state.controls)
// Silent while developing, so testing does not disturb anybody. Add ?sound to the address to hear it.
const audio = import.meta.env.DEV && !location.search.includes('sound') ? null : sounds.createSounds()
let world = build()
if (!game.fits(state, world.track)) game.openMenu(state, world.track)

// The race that was chosen: its track, its cars and everything that is made for them.
function build() {
  const name = state.series, { map } = games.SERIES[name], track = games.MAPS[map].create()
  const screen = screens.createScreen(track, name, button => game.press(state, track, button), import.meta.env.DEV && !location.search.includes('full') ? quality.LIGHT : state.controls.touch ? quality.PHONE : quality.FULL)
  return { name, track, screen }
}

let last = performance.now(), frame = requestAnimationFrame(loop)
function loop(now: number) {
  frame = requestAnimationFrame(loop)
  const elapsed = Math.min(0.1, Math.max(0, (now - last) / 1000))
  last = now
  if (state.series !== world.name) {
    world.screen.dispose()
    world = build()
    game.arrive(state, world.track)
  }
  const { track, screen } = world
  game.update(state, track, elapsed)
  audio?.update(state)
  if (state.wantsFullScreen) { state.wantsFullScreen = false; screen.toggleFullScreen() }
  screen.draw(state, now / 1000, elapsed)
}

// Hot reload: new code takes over, and the game goes on from exactly the same moment.
if (import.meta.hot) {
  import.meta.hot.accept()                                                          // Vite only finds this when it is written in full
  import.meta.hot.dispose(data => {
    cancelAnimationFrame(frame)
    stopListening()
    audio?.dispose()
    world.screen.dispose()
    data.state = state
  })
  // Some changes need a whole new page. The game is saved for that moment too.
  import.meta.hot.on('vite:beforeFullReload', () => sessionStorage.setItem(SAVED, JSON.stringify(state)))
  Object.assign(window, { game: { state, get track() { return world.track }, get screen() { return world.screen } } })                          // To look inside from the browser console
}
