export interface Choice {
  name: string;
  tagline: string;
  howTo: string[];
}

export interface MenuState {
  choice: number;
  players: number;
}

export function drawMenu(root: HTMLElement, choices: Choice[], state: MenuState, controllers: number): void {
  const cards = choices.map((choice, i) => {
    const card = document.createElement("section");
    card.className = i === state.choice ? "card chosen" : "card";
    const name = document.createElement("h2");
    name.textContent = choice.name;
    const tagline = document.createElement("p");
    tagline.textContent = choice.tagline;
    const list = document.createElement("ul");
    for (const tip of choice.howTo) {
      const item = document.createElement("li");
      item.textContent = tip;
      list.append(item);
    }
    card.append(name, tagline, list);
    return card;
  });
  const title = document.createElement("h1");
  title.textContent = "Project Racing";
  const row = document.createElement("div");
  row.className = "cards";
  row.append(...cards);
  const players = document.createElement("p");
  players.className = "players";
  players.textContent = state.players === 1 ? "▲▼  1 player" : "▲▼  2 players";
  const help = document.createElement("p");
  help.className = "help";
  help.textContent = `◀ ▶ pick a game   ·   A or Enter starts   ·   controllers connected: ${controllers}`;
  root.replaceChildren(title, row, players, help);
}

export function drawNotice(root: HTMLElement, title: string, text: string): void {
  const heading = document.createElement("h1");
  heading.textContent = title;
  const line = document.createElement("p");
  line.className = "help";
  line.textContent = text;
  root.replaceChildren(heading, line);
}
