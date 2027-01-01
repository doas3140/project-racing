# Project Racing

Four separate racing games in one browser app: formula, nascar, dakar and toys.

## Commands

- `npm run dev`: the game on port 5200 in light quality and without sound (add `?sound` to hear it), the summaries at `/summaries/` and the controller check at `/controllers`
- `npm run play`: the game in full quality on port 5201
- `npm test`: structure rules, physics and whole races
- `npm run check`: types
- Run both checks before every commit.

## The four games must stay different

- Before adding something to a game, ask what makes sense for that kind of racing only. Formula is precision and strategy. NASCAR is the pack and contact. Dakar is navigation and survival. Toys is for kids: a cartoon with surprise boxes, and the only game that has them.
- Don't give two games the same mechanic with other numbers.
- Each game has its own car, map and `rules.ts`. Conditions, race, computer drivers and screen are still shared. Move a part into a game when it becomes special for that game.

## Structure

Always think about where something belongs before writing it. Move files when a better place appears. Ask when it isn't clear.

- Everything lives in `src/domain/`, in directories by feature. `src/main.ts` only starts the game.
- The higher a directory is, the more abstract. The deeper, the more concrete.
- General things get their own top-level directory (`physics`, `race`, `design`, `map`...), and the games use them.
- `formula`, `nascar`, `dakar` and `toys` never import from each other. Only `games` imports from them, and shared code asks `games`.
- Each directory is a namespace. Its `api.ts` only exports. Other directories import it through that: `import * as physics from '../physics/api.ts'`.
- Each directory holds everything about its feature: code, notes (`<name>.md`), `summary.html` and assets. When the notes change, update the summary.
- `src/domain/games/structure.test.ts` checks that the games stay apart.

## State

- Everything that changes during a race is plain data in the game's state. Never keep game state inside models or the screen, or a code change will lose the running race.
- Hot reload must keep the exact state of a running game.
