# Project Racing

Three racing games in one, for one or two players on the same screen: a penguin and a polar bear. Alone, you race against the computer.

| Game | What it is about |
| --- | --- |
| **Formula** | Precision and strategy: tires and a real pit lane |
| **NASCAR** | The pack and contact: computer cars, emergencies, a pace car and boxes with parachutes on an oval |
| **Dakar** | Navigation and survival: a compass, trucks, sand hills, rocks and sandstorms from A to B |

## Start

```
npm install
npm run play
```

`npm run play` opens the full quality game on port 5201. `npm run dev` is for developing, on port 5200, with the summaries at `/summaries/` and a controller check at `/controllers`.

## Structure

Everything is in `src/domain`. `formula`, `nascar` and `dakar` have their own car, map and rules, and never import from each other. `games` lists the three, and everything else is shared.
