# Forecast

Status: current direction. The real UI is not designed yet.

Tells players what is coming. The [weather randomizer](../weather-randomizer/weather-randomizer.md) creates it, players see it on the [screen](../../design/screen/screen.md), and it decides where the [weather](../weather/weather.md) goes next.

## What it shows

- [Temperature](temperature/temperature.md)
- [Humidity](humidity/humidity.md)
- Fog, rain and wind, each as a slider from 0 to 100. 99 for rain means it will most likely rain very hard in the next minute or so.
- Time. It simply moves on, so it needs no slider.

## Set aside

- The moving [rain map](../../to-do/rain-map/rain-map.md). Sliders are simpler and work the same way for fog, rain and wind.

## Open questions

- Do players also see how strong the weather is right now, or only the forecast?
- Should the forecast sometimes be wrong on purpose?
