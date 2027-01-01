# Project Racing

Three separate racing games in one browser app: formula, nascar and dakar.

## Commands

- `npm run dev`: the game on port 5200, and the summaries at `/summaries/`
- `npm test`: structure rules and whole races driven by the computer
- `npm run check`: types
- Run both checks before every commit.

## The three games must stay different

- Before adding something to a game, ask what makes sense for that kind of racing only. Formula is precision and strategy. NASCAR is the pack and contact. Dakar is navigation and survival.
- Don't give two games the same mechanic with other numbers.
- Each game has its own car, conditions, race rules, map, computer drivers and screen.

## Structure

Always think about where something belongs before writing it. Move files when a better place appears. Ask when it isn't clear.

- Everything lives in `src/domain/`, in directories by feature. `src/main.ts` only starts the game.
- The higher a directory is, the more abstract. The deeper, the more concrete.
- General things get their own top-level directory (`physics`, `render`, `art`, `engine`...), and the games use them.
- `formula`, `nascar` and `dakar` never import from each other. Shared directories never import from a game.
- Each directory is a namespace. Its `api.ts` only exports. Other directories import it only through that: `import * as physics from "../physics/api"`.
- Each directory holds everything about its feature: code, notes (`<name>.md`), `summary.html` and assets. When the notes change, update the summary.
- `tests/structure.test.ts` checks these rules.

## State

- Everything that changes during a race is plain data in the game's state. Never keep game state inside models or the screen, or a code change will lose the running race.
- Random numbers come from the `dice` in the state.
