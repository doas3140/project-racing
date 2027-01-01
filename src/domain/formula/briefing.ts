/** What the buttons do. A lap alone and the race are different, so both are explained. */
export const BRIEFING = {
  qualifying: { title: 'Qualifying: you steer', does: 'Drive one fast lap. Your time decides where you start.', gas: 'Hold to go', stick: 'Steer through the corners', brake: 'Slow down before corners', boost: 'Boost. You have one, so use it on a straight', steps: [] as string[] },
  race: { title: 'Race: you overtake', does: 'The car takes the corners by itself. You pass the others.', gas: 'Hold to go', stick: 'Move left or right on the road', brake: null, boost: 'Boost', steps: ['Drive right behind a car. Your boost fills', 'Press boost', 'Follow the yellow arrow and go past'] },
}
