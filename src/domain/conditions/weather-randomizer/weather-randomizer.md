# Weather randomizer

Status: current direction.

Creates the [forecast](../forecast/forecast.md). The forecast then affects the [weather](../weather/weather.md) in the race.

## Decided

- The game has a timer, and the randomizer uses it.
- About every 10 seconds it changes things a little, but not too much.
- The changes follow the forecast.
- Lap 1 always has regular weather.

## How it could work

1. Each kind of weather is a number from 0 to 100.
2. On every tick, the forecast for fog, rain and wind moves a little.
3. The real weather then takes a step towards the forecast, and gets close to it within about a minute.
4. The [road](../road/road.md) follows the weather.

Time of day moves on steadily. The other three are random.

`summary-demo.js` is a small model of this for the summary pages. It is not game code.

## In the game now

- A change every 10 seconds. The forecast looks about one minute ahead
- Weather only starts to change after someone has finished lap 1
- The start time is random between 11:00 and 17:00, and every 10 seconds are 12 minutes in the game
- The forecast is honest: it never lies on purpose

## Open questions

- Is 10 seconds right, or should it be faster or slower?
- Should the forecast sometimes be wrong on purpose?
