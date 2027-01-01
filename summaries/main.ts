// Finds every summary.html in the domain by itself, so a new directory shows up in the menu.
const pages = import.meta.glob("../src/domain/**/summary.html", { query: "?url", import: "default" });
const menu = document.querySelector("nav")!;
const frame = document.querySelector("iframe")!;

const names = Object.keys(pages).map((path) => path.replace("../src/domain/", "").replace("/summary.html", ""));
names.sort();

function show(): void {
  const name = names.includes(location.hash.slice(1)) ? location.hash.slice(1) : names[0]!;
  frame.src = `/src/domain/${name}/summary.html`;
  for (const link of menu.querySelectorAll("a")) link.classList.toggle("chosen", link.hash === `#${name}`);
}

for (const name of names) {
  const link = document.createElement("a");
  link.href = `#${name}`;
  link.textContent = name.split("/").at(-1)!;
  if (name.includes("/")) link.className = "deep";
  menu.append(link);
}
addEventListener("hashchange", show);
show();
