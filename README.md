# Project Racing

Three racing games in one, for one or two players on the same screen. Each one plays by its own rules.

| Game | What it is about | Its own conditions |
| --- | --- | --- |
| **Formula** | Precision, tires and pit strategy | Rain, a forecast, a wet road |
| **NASCAR** | Pack racing, drafting and contact | Road heat and rubber that move the best line |
| **Dakar** | Navigation, fuel and survival | Heat, sandstorms and night |

## Start

```
npm install
npm run dev
```

Then open http://localhost:5200. Every directory has a short summary at http://localhost:5200/summaries/.

## Controls

| | Xbox controller | Player 1 | Player 2 |
| --- | --- | --- | --- |
| Steer | Left stick | A / D | ← / → |
| Drive / brake | RT / LT | W / S | ↑ / ↓ |
| Boost (Formula) | A | Space | Right Shift |
| Action (next tires, repair) | X | E | Enter |
| Pause | Menu | Esc | Esc |

## Structure

Everything is in `src/domain`. `formula`, `nascar` and `dakar` are separate games that never import from each other.
They share `engine`, `physics`, `render`, `art`, `controls`, `sounds`, `menu` and `math`, and those know nothing about any game.
