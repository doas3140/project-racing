# Project Racing

Four racing games in one, for one or two players on the same screen: a penguin and a polar bear. Alone, you race against the computer. It also works on a phone, with buttons on the screen. Play it at https://doas3140.github.io/project-racing/

| Game | What it is about |
| --- | --- |
| **Formula** | Precision and tactics: a qualifying lap, 11 rivals to overtake, tires and a real pit lane |
| **NASCAR** | The pack and contact: computer cars, emergencies, stages, pit stops and a pace car on an oval |
| **Dakar** | Navigation and survival: a compass, trucks, sand hills, rocks and sandstorms from A to B |
| **Toys** | For kids: toy karts in a giant play room, with surprise boxes |

## Start

```
npm install
npm run play
```

`npm run play` opens the full quality game on port 5201. `npm run dev` is for developing, on port 5200, with the summaries at `/summaries/` and a controller check at `/controllers`.

## Online

Every change to `main` is tested and then published by itself, in a few minutes (`.github/workflows/publish.yml`). If a test fails, the old version stays online.

## Structure

Everything is in `src/domain`. `formula`, `nascar`, `dakar` and `toys` have their own car, map and rules, and never import from each other. `games` lists the four, and everything else is shared.
