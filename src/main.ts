import * as dakar from "./domain/dakar/api";
import * as engine from "./domain/engine/api";
import * as formula from "./domain/formula/api";
import * as nascar from "./domain/nascar/api";

const kept = import.meta.hot?.data.session as engine.Session | undefined;

const game = engine.start({
  root: document.querySelector<HTMLElement>("#game")!,
  modes: [formula.mode, nascar.mode, dakar.mode],
  session: kept,
});

// A code change restarts everything around the session, but the session itself carries on.
if (import.meta.hot) {
  import.meta.hot.accept();
  import.meta.hot.dispose((data) => {
    data.session = game.session;
    game.stop();
  });
}
