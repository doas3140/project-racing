# Sounds

Status: in the game.

Player 1 is a little to the left and player 2 a little to the right. Each engine climbs in pitch with speed, drops a little at each pretend gear change and grows louder on the gas. The gears only affect what you hear.

- Formula cars have a high whine. Stock cars have a second voice an octave below. Two close pitches give trucks an uneven rumble.
- Sliding tires squeal and grass rustles under rolling wheels. A hit makes a thump. Fire crackles until the car blows up.
- Rain hisses above the lower sound of wind. Both follow the [weather](../conditions/weather/weather.md).
- Each second of the countdown gets a beep. The start sounds higher. A rising chime comes from the side of the player who finishes.

## Formula

- The end of your qualifying lap gets its own chime. In the race you hear the two nearest field cars fade in as they approach.
- A bright ping means full charge. A rising rush of air starts the boost. A small falling note means it ran out.
- Each pass in a streak sounds higher. Losing a place gives a soft low sound at most once every 2 seconds on your side.

## NASCAR

- A burst tire bangs once and flaps faster as the car speeds up. At a standstill it goes quiet. The crew rattles a wheel gun four times, then a chime sends the car out.
- A quiet tick speeds up as the pack gets nervous. The crowd groans at the first crash. Screeches and metal hits follow the pile-up, louder on the side closest to it.
- Overtime gets a three-note call. A rising signal and a cheer greet the green flag. At a stage finish the winner hears four notes and the runner-up hears two.
- When one person plays, only their car and their view of the pack are heard. Both cars count for stage places.

## Playback

`createSounds()` makes the Web Audio graph once. After each [game](../game/game.md) update, it reads the state. A low-pass filter softens each engine. Levels fade between changes and a compressor catches loud peaks.

`formulaCues` and `raceCues` compare the latest readings with the last ones heard. The first reading after a break skips old events. Nearby engines follow the current cars right away. `formulaEffects` and `raceEffects` make short buffers in code, reuse them and stop active sources on mute.

A key or pointer press wakes the audio. Controller presses try too, though the browser may still require a key or click. Menus, pauses and hidden tabs are quiet. Results have their own music and fireworks. Hot reload removes the listeners and closes the old audio context.
