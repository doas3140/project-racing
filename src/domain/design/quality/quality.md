# Quality

Status: in the game.

How much the game draws. There is a light mode for developing and a full mode for playing.

## How it works now

- Light: used by `npm run dev`. Fewer pixels, trees, fans and raindrops, simpler hills and shadows. The world is also rebuilt faster after a code change.
- Full: used by `npm run play`. Everything, as sharp as the TV can show. It has no hot reload.
- Phone: used on phones and tablets, in between. It stays smooth and the phone does not get hot.
- The race itself is exactly the same in both.

## Good to know

- The TV decides how smooth it can look. At 30 Hz you never see more than 30 pictures per second. Set it to 60 Hz in Windows under Display, Advanced display.
