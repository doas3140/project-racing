/** What one player reads on their part of the screen. */
export interface Panel {
  title: string;
  big: string;
  rows: PanelRow[];
  message?: string;
  /** A compass arrow in degrees. 0 points straight ahead, and a positive angle points right. */
  arrow?: number;
}

export interface PanelRow {
  label: string;
  value: string;
  /** Draws a bar, from 0 to 1. */
  level?: number;
  warn?: boolean;
}

function line(parent: HTMLElement, className: string, text = ""): HTMLElement {
  const element = document.createElement("div");
  element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

export function drawPanel(root: HTMLElement, panel: Panel): void {
  root.replaceChildren();
  const box = line(root, "panel-box");
  line(box, "panel-title", panel.title);
  for (const row of panel.rows) {
    const element = line(box, row.warn ? "panel-row warn" : "panel-row");
    line(element, "panel-label", row.label);
    line(element, "panel-value", row.value);
    if (row.level !== undefined) {
      line(line(element, "panel-bar"), "panel-level").style.width = `${Math.round(row.level * 100)}%`;
    }
  }
  line(root, "panel-big", panel.big);
  if (panel.arrow !== undefined) line(root, "panel-arrow", "▲").style.rotate = `${panel.arrow}deg`;
  if (panel.message) line(root, "panel-message", panel.message);
}
