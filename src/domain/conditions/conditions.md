# Conditions

Status: current direction, as described by the players.

Everything that changes during a race, for all players at the same time. Each step affects the next one:

1. The [weather randomizer](weather-randomizer/weather-randomizer.md) creates the forecast.
2. The [forecast](forecast/forecast.md) holds fog, rain, time, wind, temperature and humidity. Players see it on the [screen](../design/screen/screen.md).
3. The [weather](weather/weather.md) is what it is like in the race right now, with its effects.
4. The [road](road/road.md) gets wet or dry, and hot or cold.
5. The [driving physics](../driving-physics/driving-physics.md) change with the road.

Players see the forecast, but can only react in the [pit stop](../race/pit-stop/pit-stop.md).
