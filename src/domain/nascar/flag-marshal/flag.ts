import type { State } from '../../game/api.ts'

export function flag({ emergencies, players }: State, laps: number) {
  const { paceCar, pileUp } = emergencies
  const a = players[0].racer, b = players[1].racer
  if (a.finished !== null || b.finished !== null) return 'checkered'
  if (paceCar?.green === null || pileUp.seconds !== null) return 'yellow'
  if (paceCar) return 'green'
  return Math.max(a.laps.length, b.laps.length) >= laps - 1 ? 'white' : 'green'
}
