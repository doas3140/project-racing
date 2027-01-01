import * as style from '../design/art-style/cartoon-kart/api.ts'
import type { Model } from '../driving-physics/car/api.ts'
import type { State } from '../game/api.ts'
import type { Track } from '../map/api.ts'
import * as car from './car/api.ts'
import { shapes } from './figures.ts'
import * as marshal from './flag-marshal/api.ts'
import * as crew from './pit-crew/api.ts'

export function createModels(track: Track, colors: string[], karts: { model: Model }[]) {
  const batch = shapes(), tower = marshal.createModel(track, batch()), strip = car.rubber()
  const teams = karts.map(({ model }, i) => crew.createModel(track, i, colors[i], model, batch()))
  const flats = karts.map(({ model }) => car.createFlat(model, strip))
  const root = style.group(tower.root, ...teams.map(team => team.root))

  function update(state: State, laps: number, racing: boolean) {
    root.visible = racing
    const seconds = state.phase === 'countdown' ? -state.countdown : state.seconds
    if (racing) tower.update(state, laps, seconds)
    for (let i = 0; i < teams.length; i++) {
      const player = state.players[i]
      const replaced = teams[i].update(player, seconds, racing)
      flats[i](player.car, racing && !replaced, !player.pit.lane && player.racer.finished === null && player.car.wrecked === 0)
    }
  }
  return { root, update }
}
