# Wind-up rivals

A tin robot, duck, teddy, dinosaur, stack of blocks and ball drive the six karts. Keep them in grid list order so each keeps its color and face.

## One step

Keep the array from `create(track, slots, random)` in the race state. Before physics, save `wrecks = rivals.map(({ car }) => car.wrecked > 0)`. Pass all eight cars to `pedals` and both players' `racer.along` values. Use `power(rival)`, `near: rival.racer.index`, `autopilot: 0` and `ghost: rival.racer.finished !== null`.

After physics call `update(rivals, wrecks, cars, track, laps, seconds, dt)`. Keep the players' usual item use and pickup entries. Call the shared update once for everyone.

```ts
const toys = rivals.map(({ car, pocket }) => ({ car, pocket, lead: 0, plays: false }))
items.update(road, [...playerEntries, ...toys], cars, track, dt, boxes)
games.rivals.useItems(rivals, road, players, track, dt)
```

Here `games.rivals` stands for the module exposed through games. Use the Toys box weights. The players get first chance at a box. With `plays: false` the shared step still ticks the toys' pockets, applies drag and checks oil. It skips its random pickup. Each toy rolls with its saved luck and box count instead. The front half uses the leading player's chances. Pickup reach and repair threshold match the private values in race/items.

The toys wait one to four seconds, then keep the item until it helps. They look along the road across the start line too. They leave room for nearby cars. Shared physics still applies its usual slipstream to every kart.

## Picture

Call `createRivals().update` on the same view each frame with the rivals, leftover time and the current night, seconds and step. The key turns with distance. Six groups of instances draw the karts, drivers and effects. A new view needs only the current frame.
