import * as conditions from '../conditions/api.ts'
import * as controls from '../controls/api.ts'
import * as drivingPhysics from '../driving-physics/api.ts'
import * as cars from '../driving-physics/car/api.ts'
import * as damage from '../driving-physics/car/damage/api.ts'
import * as tires from '../driving-physics/car/tires/api.ts'
import * as help from '../driving-physics/driving-help/api.ts'
import * as hills from '../driving-physics/hills/api.ts'
import * as math from '../math/api.ts'
import * as map from '../map/api.ts'
import * as items from '../race/items/api.ts'
import * as pitStop from '../race/pit-stop/api.ts'
import * as race from '../race/api.ts'
import * as championship from '../race/championship/api.ts'
import * as computerDriver from '../race/computer-driver/api.ts'
import * as games from '../games/api.ts'
import * as traffic from '../race/traffic/api.ts'
import * as buttons from './buttons.ts'
import { backRow, createField, createRivals, createPlayer, createTraffic, type Part, type Player, type State } from './state.ts'

/** The game always moves in steps of this many seconds, so it plays the same on every screen. */
export const STEP = 1 / 120
/** How much holding the stick changes the autopilot in one second. */
const SLIDER_SPEED = 0.25
/** Every press of the button takes the next one. */
const BRIGHTNESS = [1, 0.75, 0.6, 0.45]
/** With tires that miss this much grip, or this much damage, a stop is worth it. Otherwise nobody drives into the pits by accident while overtaking. */
const WRONG_TIRES = 0.05, BROKEN = 0.25
const NOTHING: cars.Pedals = { gas: 0, brake: 0, steer: 0 }

function lineUp(state: State, track: map.Track, slots?: number[]) {
  state.players = state.players.map((player, i) => createPlayer(track, i, player.driver, state.series, player.autopilot, slots?.[i] ?? backRow(state.series) + i))
  state.field = createField(track, state.series, slots); state.rivals = createRivals(track, state.series); state.qualifying = null
  state.items = items.create()
  state.computers = state.players.map((_, i) => state.watch || (state.controls.alone && i === 1) ? computerDriver.create() : null)
  state.traffic = createTraffic(track, state.series)
  state.emergencies = games.createEmergencies()
  state.conditions = conditions.create(games.SERIES[state.series].climate)
  state.seconds = 0; state.leftover = 0; state.paused = false; state.briefing = null
}
/** After a race that everybody watched, the next one is to watch too. Only the menu ends that. slots: the grid after the qualifying, where the weather stays as it is. */
export function start(state: State, track: map.Track, slots?: number[]) {
  const before = state.conditions
  lineUp(state, track, slots)
  if (slots) state.conditions = before
  games.FIELD[state.series]?.fitTires(state.field, state.conditions.road)
  controls.forgetTaps(state.controls)
  state.countdown = race.COUNTDOWN_SECONDS
  state.phase = 'countdown'
}
/** The qualifying first, if this game has one. */
export function begin(state: State, track: map.Track) {
  const qualifying = games.QUALIFYING[state.series]
  if (!qualifying) return start(state, track)
  lineUp(state, track)
  controls.forgetTaps(state.controls)
  state.qualifying = qualifying.create(state.field.length, state.conditions.road); state.field = []
  for (const { car, racer, duel } of state.players) {
    duel.charge = 1                                                          // Use it where it helps most
    const { meters, speed } = qualifying.ROLLING, place = map.placeAt(track, -meters)
    Object.assign(car, place, { speed, vx: Math.sin(place.heading) * speed, vz: Math.cos(place.heading) * speed })
    Object.assign(racer, { along: -meters, index: map.locate(track, place.x, place.z, -1).index })
  }
  state.countdown = race.ROLLING_COUNTDOWN_SECONDS
  state.phase = 'countdown'
  brief(state, 'qualifying')
}
// Shows what the buttons do, and waits until everybody is ready. Once for each part, until somebody opens the menu.
function brief(state: State, part: Part) {
  if (!games.BRIEFING[state.series] || state.knows.includes(part)) return
  const ready = state.computers.map(Boolean)
  if (ready.every(Boolean)) return
  state.knows.push(part); state.briefing = { part, ready }
}
export function openMenu(state: State, track: map.Track) {
  state.watch = false; state.championship = null; state.knows = []
  lineUp(state, track)
  controls.forgetTaps(state.controls)
  state.phase = 'menu'
}
export function swapDrivers({ players }: State) {
  [players[0].driver, players[1].driver] = [players[1].driver, players[0].driver]
}

/** Another race has its own autopilot. The screen sees the change and brings the other track and cars. */
export function chooseSeries(state: State, name: games.SeriesName) {
  if (state.series === name) return
  state.series = name
  for (const player of state.players) player.autopilot = games.SERIES[name].autopilot
}

/** Is everybody still on the track? A game from before the track was changed may not fit on it any more. */
export const fits = ({ players }: State, track: map.Track) => players.every(({ car, racer }) =>
  racer.index < track.count && Math.abs(map.locate(track, car.x, car.z, racer.index).offset) < Math.min(track.wall + 1, LOST))

/** The track of another race is ready. In a championship the race starts right away. */
export const arrive = (state: State, track: map.Track) => state.championship ? begin(state, track) : openMenu(state, track)

// The next race of a championship. If it has another track, the screen brings that one first, and then `arrive` starts the race.
function startRound(state: State, track: map.Track) {
  const name = championship.raceOf(state.championship!)
  if (state.series === name) begin(state, track)
  else chooseSeries(state, name)
}

/** What each button in the menus does. */
export function press(state: State, track: map.Track, button: buttons.Button) {
  if (button === 'play') begin(state, track)
  else if (button === 'championship') { state.championship = championship.create(); startRound(state, track) }
  else if (button === 'next') { if (state.championship && !championship.isOver(state.championship)) { championship.nextRace(state.championship); startRound(state, track) } }
  else if (button === 'watch') { state.championship = null; state.watch = true; begin(state, track) }
  else if (button === 'openMenu') openMenu(state, track)
  else if (button === 'resume') state.paused = false
  else if (button === 'fullScreen') state.wantsFullScreen = true
  else if (button === 'brightness') state.brightness = BRIGHTNESS[(BRIGHTNESS.indexOf(state.brightness) + 1) % BRIGHTNESS.length]
  else if (button === 'swap') swapDrivers(state)
  else if (button === 'formula' || button === 'nascar' || button === 'dakar' || button === 'toys') chooseSeries(state, button)
  else if (button === 'laps5' || button === 'laps10') state.totalLaps = button === 'laps5' ? 5 : 10
  else if (button === 'players1' || button === 'players2') controls.setAlone(state.controls, button === 'players1')
  else if (button === 'controllers') controls.setControllers(state.controls, !state.controls.controllersOn)
  else controls.leaveSeat(state.controls, button === 'leave0' ? 0 : 1)
}

// Someone moves through a menu, or presses the selected button.
function useMenu(state: State, track: map.Track) {
  const { x, y, press: pressed } = controls.menuMove(state.controls)
  state.selected = buttons.move(buttons.rows(state), state.selected, x, y)
  if (pressed && state.selected) press(state, track, state.selected)
  controls.forgetTaps(state.controls)
}

/** Moves the game forward by the time since the last picture. */
export function update(state: State, track: map.Track, elapsed: number) {
  controls.lookAtControllers(state.controls)
  const menu = controls.menuTapped(state.controls)
  if (state.phase === 'menu' || state.phase === 'results') {
    if (menu) press(state, track, state.phase === 'menu' ? 'play' : buttons.onward(state))
    return useMenu(state, track)
  }
  if (menu || controls.tapped(state.controls, 'Escape')) { state.paused = !state.paused; state.selected = null }
  if (state.paused) return useMenu(state, track)
  state.selected = null
  const { touch } = state.controls
  if (touch) touch.ownGas = !games.LANE_STEERING[state.series]               // There the right speed in a turn is the game, so it has a gas button
  if (touch?.upright) return
  state.leftover += Math.min(elapsed, 0.1)
  if (state.leftover < STEP) return                                          // A fast screen draws more often than the game moves. Presses wait for the next step
  while (state.leftover >= STEP) {
    state.leftover -= STEP
    step(state, track, STEP)
  }
  // Presses that nobody used are gone, so an old press cannot choose tires later.
  controls.forgetTaps(state.controls)
}

/** One step of the countdown or the race. */
export function step(state: State, track: map.Track, dt: number) {
  state.players.forEach((player, i) => {
    if (state.computers[i] || games.LANE_STEERING[state.series] || (games.DUELS[state.series] && !state.qualifying)) return
    const move = controls.slider(state.controls, i)
    if (move) player.autopilot = games.limitAutopilot(state.series, player.autopilot + move * SLIDER_SPEED * dt)
  })
  if (state.phase === 'countdown') {
    const { briefing } = state
    if (briefing) {
      briefing.ready = briefing.ready.map((ready, i) => controls.readyTapped(state.controls, i) || ready)
      if (briefing.ready.every(Boolean)) state.briefing = null
      return
    }
    state.countdown -= dt
    if (state.countdown > 0) return
    state.phase = 'race'
  }
  if (state.phase !== 'race') return
  if (state.qualifying) return qualify(state, state.qualifying, track, dt)
  const { players, computers } = state, someoneOnLap2 = players.some(player => player.racer.laps.length > 0)
  state.seconds += dt
  conditions.update(state.conditions, someoneOnLap2, dt)
  const everyone = [...players, ...state.traffic, ...state.field, ...state.rivals].map(({ car }) => car), toyWrecks = state.rivals.map(({ car }) => car.wrecked > 0), rivalWrecks = state.traffic.map(rival => rival.car.wrecked > 0), fieldWrecks = state.field.map(({ car }) => car.wrecked > 0)
  const emergencies = games.EMERGENCIES[state.series], { now } = state.emergencies, { road } = state.conditions
  // For the computer, an emergency is like rocks on the road
  const seen = players.map(({ racer }) => emergencies && now ? { ...track, rocks: emergencies.obstacles(now, racer.along, track) } : track)
  const wear = games.TIRE_WEAR[state.series], metersLeft = (player: Player) => track.lap * games.raceLaps(state) - player.racer.along
  const computerStops = (player: Player, i: number) => wear?.computerStops(player.car, computers[i]!.luck, metersLeft(player), track)
  const careful = (player: Player) => player.pit.plan === 'careful'
  const lanes = games.LANE_STEERING[state.series], roadFor = (player: Player) => emergencies && now ? { ...road, wetness: Math.max(road.wetness, emergencies.wetness(now, player.racer.along, careful(player), track)) } : road
  // Before a restart everybody drives on the side they chose
  const sides = players.map(player => emergencies?.side(state.emergencies, player.pit) ?? null)
  const duels = games.DUELS[state.series], field = games.FIELD[state.series], toys = games.RIVALS[state.series], all = duels?.see([...players, ...state.field], track) ?? [], laps = games.raceLaps(state)
  // Who is done rolls out, and nobody has to drive around them
  const racing = all.filter((_, i) => [...players, ...state.field][i].racer.finished === null)
  const needsStop = ({ car }: Player) => tires.missing(car.tire, road.wetness, road.temperature, road.snow) > WRONG_TIRES || car.damage > BROKEN
  const wishes = players.map((player, i) => computers[i] && duels ? duels.think(player.duel, all[i], player.racer.index, racing, track, needsStop(player) && player.pit.near) : computers[i]
    ? computerDriver.drive(computers[i], player, everyone.filter(car => car !== player.car), players[1 - i].racer.along - player.racer.along, player.pocket.holding || !games.SERIES[state.series].boxes ? null : items.nextBox(state.items, track, player.racer.along, computers[i].lane), seen[i], emergencies && now ? emergencies.roadAhead(now, player.racer.along, careful(player), road, track) : road, state.seconds, dt, computerStops(player, i), sides[i])
    : controls.pedals(state.controls, i))
  if (duels) players.forEach(({ duel, racer }, i) => duels.use(duel, racer.finished === null && (computers[i] ? duels.wantsBoost(duel, all[i], racer.index, racing, track) : controls.itemTapped(state.controls, i)), dt))
  const pedals = wishes.map((wish, i) => {
    const player = players[i], side = sides[i], burst = !!wear?.isBurst(player.car)
    // With a burst tire there is only one way: slowly, and right into the pits
    const able = burst ? wear!.limp({ ...wish, steer: lanes && !computers[i] && player.pit.near ? 1 : wish.steer }, player.car) : wish
    const allowed = emergencies ? emergencies.obey(state.emergencies, able, player, [...players, ...state.traffic], track) : able
    if (duels) {
      if (player.car.wrecked > 0 || player.pit.lane || player.racer.finished !== null) { duels.letGo(player.duel); return allowed }
      return duels.drive(player.duel, all[i], player.racer.index, allowed, racing, track, road, needsStop(player) && pitStop.wantsIn(player.pit, track, player.racer.along, allowed.steer), dt)
    }
    if (!lanes || computers[i]) return allowed
    if (player.car.wrecked > 0 || player.pit.lane) { lanes.letGo(player.steering); return allowed }
    const sideways = allowed.steer || side === null || player.steering.lane === null ? allowed.steer : math.clamp(side - player.steering.lane, -1, 1)
    return lanes.drive(player.steering, player.car, player.racer, { ...allowed, steer: sideways }, track, roadFor(player), pitStop.wantsIn(player.pit, track, player.racer.along, allowed.steer), dt)
  })
  const bumps = players.map(player => player.car.bump), wrecks = players.map(player => player.car.wrecked > 0)
  players.forEach((player, i) => {
    const { pit, car, racer } = player
    if (racer.finished !== null) { if (pit.lane) pitStop.leave(pit); pit.near = false; return }
    pitStop.enter(pit, track, car, racer.index, racer.laps.length + 1 >= games.raceLaps(state) || (!!wear && !wear.worthIt(car)) || (!!duels && !needsStop(player)), // Nobody slides into the pits by accident
      computers[i] ? computerStops(player, i) ?? true : !lanes || lanes.wantsPits(player.steering, track))
    pitStop.drive(pit, track, car, i, !wear, dt)
    if (!pit.lane && car.wrecked === 0) wear?.update(car, track, dt)
  })
  const rivalPedals = (rival: traffic.Rival) => {
    const wish = traffic.pedals(rival, everyone, track, road, emergencies ? emergencies.route(state.emergencies, rival.racer.along, rival.lane, track) : undefined)
    return emergencies ? emergencies.obey(state.emergencies, wish, rival, players, track) : wish
  }
  field?.usePits(state.field, track, road, laps, dt)
  drivingPhysics.step([...players.map((player, i) => ({
    car: player.car, near: player.racer.index, power: pitStop.power(player.pit) * items.power(player.pocket) * (lanes?.power(player.steering) ?? 1) * (duels?.power(player.duel) ?? 1), autopilot: computers[i] || lanes || duels || pitStop.wantsIn(player.pit, track, player.racer.along, pedals[i].steer) ? 0 : player.autopilot, inPit: player.pit.lane !== null, wetness: emergencies && now ? emergencies.wetness(now, player.racer.along, careful(player), track) : 0, ghost: player.racer.finished !== null,
    pedals: player.racer.finished === null ? pedals[i] : slowDown(player, track),
  })), ...state.traffic.map(rival => ({ car: rival.car, near: rival.racer.index, power: 1, autopilot: 0, wetness: emergencies && now ? emergencies.wetness(now, rival.racer.along, false, track) : 0,
    pedals: rivalPedals(rival) })), ...state.field.map((driver, i) => ({ car: driver.car, near: driver.racer.index, power: field!.power(driver) * pitStop.power(driver.pit), autopilot: 0, inPit: driver.pit.lane !== null, ghost: driver.racer.finished !== null,
    pedals: driver.racer.finished !== null ? slowDown(driver, track) : field!.pedals(driver, all[players.length + i], racing, players.map(({ racer }) => racer.along), track, road, dt) })), ...state.rivals.map(rival => ({ car: rival.car, near: rival.racer.index, power: toys!.power(rival), autopilot: 0, ghost: rival.racer.finished !== null,
    pedals: toys!.pedals(rival, everyone, players.map(({ racer }) => racer.along), state.items, track, dt) }))], track, state.conditions, state.seconds, dt)
  traffic.update(state.traffic, rivalWrecks, everyone, track, state.conditions.road, state.seconds, dt)
  field?.update(state.field, fieldWrecks, everyone, track, laps, state.seconds, dt)
  toys?.update(state.rivals, toyWrecks, everyone, track, laps, state.seconds, dt)
  useItems(state, track, everyone, dt)
  toys?.useItems(state.rivals, state.items, players, track, dt)
  emergencies?.update(state.emergencies, players, state.traffic, track, Math.min(...players.map(metersLeft)), games.laps(state.series, state.totalLaps), dt)
  players.forEach((player, i) => { if (!computers[i]) controls.feelHit(state.controls, i, bumps[i], player.car.bump) })

  players.forEach((player, i) => {
    const newLap = race.follow(player.racer, track, player.car, games.raceLaps(state), state.seconds, dt)
    if (newLap && player.racer.finished === null && !track.pitLane && !emergencies && games.SERIES[state.series].choices.length) pitStop.open(player.pit)
    const choices = emergencies?.choices(state.emergencies, games.SERIES[state.series].choices) ?? games.SERIES[state.series].choices, choice = !computers[i] && player.pit.choosing > 0 ? controls.choice(state.controls, i) : null
    const wanted = computers[i] ? computerDriver.choose(computers[i], player, choices, state.conditions.road, state.conditions.weather.fog, players[1 - i].pit.plan) : choice === null ? undefined : choices[choice]
    if (wanted) pitStop.choose(player.pit, player.car, wanted)
    const ready = pitStop.update(player.pit, dt)
    if (ready === 'lights') player.car.fogLights = true
    else if (ready === 'repair') damage.repair(player.car)
    else if (ready === 'service') { damage.repair(player.car); player.car.wear = 0 }
    else if (ready) player.car.tire = ready
    if (duels && player.pit.lane?.step === 'standing') damage.repair(player.car) // The crew also brings a new wing
    if (wrecks[i] && player.car.wrecked === 0) { putBack(player, seen[i]); damage.renew(player.car) }
    if (!player.pit.lane) rescue(player, seen[i], pedals[i], dt)
  })
  const counted = duels && [...players, ...state.field].map(({ car, racer, pit }) => ({ along: racer.along, plays: !car.wrecked && !pit.lane && racer.finished === null }))
  if (counted) players.forEach(({ duel }, i) => duels.count(duel, i, counted, dt))
  const first = Math.min(...players.map(player => player.racer.finished ?? Infinity))
  const people = players.filter((_, i) => !computers[i]), last = people.length ? Math.max(...people.map(player => player.racer.finished ?? Infinity)) : Infinity
  if (players.every(player => player.racer.finished !== null && state.seconds - player.racer.finished > 3) || state.seconds - first > race.WAIT_SECONDS || state.seconds - last > race.WAIT_FOR_COMPUTER) {
    state.phase = 'results'
    if (state.championship) {
      const racers = players.map(player => player.racer)
      championship.addRace(state.championship, racers, games.STAGES[state.series]?.points(racers, games.laps(state.series, state.totalLaps)))
    }
  }
}

// The fast lap before the race. The players cannot touch each other.
function qualify(state: State, session: games.Qualifying, track: map.Track, dt: number) {
  const { players, computers, conditions: { road } } = state, driving = session.board === null
  state.seconds += dt
  const wrecks = players.map(({ car }) => car.wrecked > 0), bumps = players.map(({ car }) => car.bump)
  const pedals = players.map((player, i) => player.racer.finished !== null || !driving ? slowDown(player, track)
    : computers[i] ? computerDriver.drive(computers[i], player, [], 0, null, track, road, state.seconds, dt) : controls.pedals(state.controls, i))
  const duels = games.DUELS[state.series], straight = (racer: race.Racer) => [0, 60, 120].every(meters => Math.abs(track.bend[(racer.index + Math.round(meters / track.step)) % track.count]) < 0.004)
  if (duels && driving) players.forEach(({ duel, racer }, i) => duels.use(duel, computers[i] ? !duel.boosting && racer.along > 0 && straight(racer) : controls.itemTapped(state.controls, i), dt))
  // One by one, so nobody gets a slipstream from a car that they cannot see
  players.forEach(({ car, racer, duel, autopilot }, i) => drivingPhysics.step([{ car, near: racer.index, power: duels?.power(duel) ?? 1, autopilot: computers[i] ? 0 : autopilot, ghost: true, pedals: pedals[i] }], track, state.conditions, state.seconds, dt))
  players.forEach((player, i) => {
    const { car, racer } = player
    if (!computers[i]) controls.feelHit(state.controls, i, bumps[i], car.bump)
    if (racer.along < 0) racer.lapStart = state.seconds                       // The time starts at the line
    if (race.follow(racer, track, car, 1, state.seconds, dt) && driving) session.times[i] = racer.laps[0]
    if (wrecks[i] && car.wrecked === 0) { putBack(player, track); damage.renew(car) }
    rescue(player, track, pedals[i], dt)
  })
  const qualifying = games.QUALIFYING[state.series]!, skip = !driving && controls.menuMove(state.controls).press
  if (qualifying.update(session, state.seconds, skip, dt)) { start(state, track, qualifying.slots(session)); brief(state, 'race') }
}

// The closest one that is further.
const nextAhead = <T extends { racer: race.Racer }>(me: race.Racer, others: T[]) =>
  others.filter(({ racer }) => racer.along > me.along).sort((a, b) => a.racer.along - b.racer.along)[0] as T | undefined

// Players take boxes and use what was in them.
function useItems(state: State, track: map.Track, everyone: cars.Car[], dt: number) {
  const { players } = state, { boxes } = games.SERIES[state.series]
  if (!boxes) return
  players.forEach((player, i) => {
    const { car, racer, pocket, pit } = player, others = [players[1 - i], ...state.rivals].filter(other => other.racer.finished === null), behind = players[1 - i].racer.along - racer.along, ahead = (racer.index + Math.round(car.speed * 1.2 / track.step)) % track.count
    const wants = state.computers[i] ? items.isGoodMoment(pocket, behind, Math.abs(track.bend[ahead])) : controls.itemTapped(state.controls, i)
    if (wants && racer.finished === null && !pit.lane) items.use(pocket, state.items, car, track, nextAhead(racer, others) ?? players[1 - i])
  })
  const everybody = [...players, ...state.rivals], middle = everybody.reduce((sum, { racer }) => sum + racer.along, 0) / everybody.length
  // The toys take their boxes by themselves
  items.update(state.items, [...players.map(({ car, pocket, racer, pit }) => ({ car, pocket, lead: racer.along - middle, plays: racer.finished === null && !pit.lane })), ...state.rivals.map(({ car, pocket }) => ({ car, pocket, lead: 0, plays: false }))], everyone, track, dt, boxes)
}

// After the finish the car follows the road by itself and stops.
function slowDown({ car, racer }: Pick<Player, 'car' | 'racer'>, track: map.Track): cars.Pedals {
  if (car.speed < 1) return NOTHING
  return { gas: 0, brake: 0.022, steer: help.steerTo(car, map.placeAt(track, racer.along + 8 + car.speed * 0.4)) }
}

/** Without a fence nobody can get lost: this many meters away from the road, a car is put back. */
const LOST = 150

// A car that wants to drive but does not move for 2 seconds is put back on the road.
function rescue(player: Player, track: map.Track, pedals: cars.Pedals, dt: number) {
  const { car, racer } = player, tries = !car.wrecked && racer.finished === null && pedals.gas > 0.3 && Math.abs(car.speed) < 1.5
  racer.stuck = tries ? racer.stuck + dt : 0
  // Behind the start of a race from A to B there is nothing, so the car starts again from there.
  if (track.finish && racer.along < -LOST) Object.assign(racer, { along: 0, index: 0, stuck: 2 })
  if (racer.stuck >= 2 || Math.abs(map.locate(track, car.x, car.z, racer.index).offset) > LOST) putBack(player, track)
}

// Puts a car on the road where it was, or a bit further when a rock is there.
function putBack({ car, racer, steering, duel }: Player, track: map.Track) {
  steering.lane = null; steering.wide = 0; duel.lane = null
  // Past a rock, so nobody drives into the same one again
  const blocked = (at: { x: number, z: number }) => track.rocks?.some(rock => Math.hypot(rock.x - at.x, rock.z - at.z) < 11)
  let along = racer.along, free = map.placeAt(track, along)
  for (let tries = 0; tries < 6 && blocked(free); tries++) free = map.placeAt(track, along += 7)
  Object.assign(car, { ...free, vx: 0, vz: 0, turn: 0, speed: 0 })
  hills.settle(car, track.ground)
  racer.stuck = 0
}
