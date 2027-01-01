# Game

Status: in the game.

Puts everything together: the menu, the countdown, the race and the results.

## How it works now

- State: everything that changes is plain data in one place, so new code can take over a running race
- Order: weather randomizer, forecast, weather, road, then the cars
- Steps: 120 small steps per second, no matter how fast the screen is
- Tests: `game.test.ts` lets two pretend players drive a whole race. Run it with `npm test`
