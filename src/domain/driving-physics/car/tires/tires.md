# Tires

Status: exploring. Players choose tires in the [pit stop](../../../race/pit-stop/pit-stop.md), so the differences must be easy to feel.

Works out how much grip each tire has, and the force it puts on the car. This matters most for how the car feels.

## Ideas so far

- Grip and sliding
- Temperature
- Wear
- Each of the four tires is simulated separately

## In the game now

- Dry tires (yellow): best on a dry road, very slippery in the wet
- Wet tires (blue): best with a lot of water, slow when it is dry
- Snow tires (white, with spikes): best on a white road
- With the wrong tires the car still turns, but it drifts: the back slides out and you lose speed
- With the wrong tires the car is also slower when it goes straight
- On a soaked formula track dry tires cost about 25 seconds a lap. On a dry track wet tires cost 2 to 8
- No wear and no tire temperature yet

## Open questions

- How do weather and the road surface change grip?
- How does the player notice that a tire is too hot or worn?

## Handling

Choose by the road: dry tires on a dry road, wet tires from about 25 wetness, and snow tires when the road is white. Cold asphalt reduces dry grip. A forecast alone never changes steering.
