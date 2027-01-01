# Sounds

Status: in the game.

Player 1 is a little to the left and player 2 a little to the right. Each engine climbs in pitch with speed, drops a little at each pretend gear change and grows louder on the gas. The gears only affect what you hear.

- Formula cars have a high whine. Stock cars have a second voice an octave below. Two close pitches give trucks an uneven rumble.
- Sliding tires squeal and grass rustles under rolling wheels. A hit makes a thump. Fire crackles until the car blows up.
- Rain hisses above the lower sound of wind. Both follow the [weather](../conditions/weather/weather.md).
- Each second of the countdown gets a beep. The start sounds higher. A rising chime comes from the side of the player who finishes.

`createSounds()` makes the Web Audio graph once. After each [game](../game/game.md) update, it reads the state and remembers the last count, impacts, wrecks and finishes locally. A low-pass filter softens each engine. Levels fade between changes and a compressor catches loud peaks.

A key or pointer press wakes the audio. Controller presses try too, though the browser may still require a key or click. Menus, results, pauses and hidden tabs are quiet. Hot reload removes the listeners and closes the old audio context.
