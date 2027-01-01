import * as controls from "../controls/api";
import * as menu from "../menu/api";
import "../menu/style.css";
import * as render from "../render/api";
import * as sounds from "../sounds/api";
import { makeClock } from "./clock";
import type { AnyMode } from "./mode";
import { newSession, type Session } from "./session";

export interface Game {
  session: Session;
  stop(): void;
}

export interface GameOptions {
  root: HTMLElement;
  modes: AnyMode[];
  session?: Session;
}

function layer(root: HTMLElement, className: string): HTMLElement {
  const element = document.createElement("div");
  element.className = className;
  root.append(element);
  return element;
}

export function start({ root, modes, session = newSession() }: GameOptions): Game {
  const stage = render.openStage(root);
  const panels = layer(root, "panels");
  const overlay = layer(root, "menu");
  const devices = controls.connect();
  const clock = makeClock();
  let view: render.View<unknown> | null = null;
  let motors: sounds.Motors | null = null;
  let menuShown = "";
  let panelAge = 1;
  let last = performance.now();
  let frame = 0;

  const modeOf = (id: string) => modes.find((mode) => mode.id === id)!;

  function openRace(): void {
    const race = session.race!;
    view = modeOf(race.modeId).view(race.state);
    stage.resetCameras();
    motors = sounds.startMotors(race.players);
    panels.replaceChildren();
    for (let i = 0; i < race.players; i++) layer(panels, "panel");
    panelAge = 1;
  }

  function closeRace(): void {
    if (view) render.clearScene(view.scene);
    view = null;
    motors?.stop();
    motors = null;
    panels.replaceChildren();
  }

  function beginRace(mode: AnyMode, players: number): void {
    closeRace();
    const seed = Math.floor(Math.random() * 2 ** 31);
    session.race = { modeId: mode.id, players, paused: false, state: mode.create({ players, seed }) };
    openRace();
  }

  function leaveRace(): void {
    closeRace();
    session.race = null;
  }

  function useMenu(press: controls.MenuPress): void {
    const { menu: state } = session;
    if (press === "left") state.choice = (state.choice + modes.length - 1) % modes.length;
    if (press === "right") state.choice = (state.choice + 1) % modes.length;
    if (press === "up" || press === "down") state.players = 3 - state.players;
    if (press === "choose") beginRace(modes[state.choice]!, state.players);
  }

  function useRaceMenu(press: controls.MenuPress): void {
    const race = session.race!;
    const mode = modeOf(race.modeId);
    if (mode.finished(race.state)) {
      if (press === "pause") leaveRace();
    } else if (press === "pause") race.paused = !race.paused;
    else if (race.paused && press === "choose") race.paused = false;
    else if (race.paused && press === "down") leaveRace();
    else if (race.paused && press === "up") beginRace(mode, race.players);
  }

  function showMenu(): void {
    const key = JSON.stringify([session.menu, session.race?.paused, !session.race, devices.controllers()]);
    if (key === menuShown) return;
    menuShown = key;
    overlay.hidden = session.race !== null && !session.race.paused;
    if (!session.race) menu.drawMenu(overlay, modes, session.menu, devices.controllers());
    else if (session.race.paused) menu.drawNotice(overlay, "Paused", "A: continue   ·   ▲ restart   ·   ▼ back to the menu");
  }

  function tick(now: number): void {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    for (const press of devices.presses()) (session.race ? useRaceMenu : useMenu)(press);
    showMenu();

    const race = session.race;
    if (!race || !view) return;
    const mode = modeOf(race.modeId);
    if (!race.paused) {
      const inputs = Array.from({ length: race.players }, (_, i) => devices.drive(i));
      clock(dt, (step) => mode.step(race.state, inputs, step));
    }
    stage.draw(view, race.state, race.players, race.paused ? 0 : dt);
    motors?.play(race.paused ? [] : Array.from({ length: race.players }, (_, i) => mode.motor(race.state, i)));

    panelAge += dt;
    if (panelAge > 0.08) {
      panelAge = 0;
      [...panels.children].forEach((element, i) => menu.drawPanel(element as HTMLElement, mode.panel(race.state, i)));
    }
  }

  if (session.race) openRace();
  frame = requestAnimationFrame(tick);

  return {
    session,
    stop() {
      cancelAnimationFrame(frame);
      closeRace();
      devices.stop();
      stage.stop();
      panels.remove();
      overlay.remove();
    },
  };
}
