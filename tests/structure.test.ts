import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { describe, expect, test } from "vitest";

const DOMAIN = resolve("src/domain");
const GAMES = ["formula", "nascar", "dakar"];

function filesIn(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? filesIn(path) : path.endsWith(".ts") ? [path] : [];
  });
}

const top = (path: string) => relative(DOMAIN, path).split(/[\\/]/)[0]!;

const imports = filesIn(DOMAIN).flatMap((file) =>
  [...readFileSync(file, "utf8").matchAll(/from "(\.[^"]+)"/g)].map((match) => ({
    file,
    target: resolve(dirname(file), match[1]!),
    text: `${relative(DOMAIN, file)} -> ${match[1]}`,
  })),
);

describe("structure", () => {
  test("the games never import from each other", () => {
    const wrong = imports.filter(({ file, target }) => GAMES.includes(top(file)) && GAMES.includes(top(target)) && top(file) !== top(target));
    expect(wrong.map((i) => i.text)).toEqual([]);
  });

  test("shared directories never import from a game", () => {
    const wrong = imports.filter(({ file, target }) => !GAMES.includes(top(file)) && GAMES.includes(top(target)));
    expect(wrong.map((i) => i.text)).toEqual([]);
  });

  test("other directories are only imported through their api", () => {
    const wrong = imports.filter(({ file, target }) => dirname(file) !== dirname(target) && !target.endsWith("api"));
    expect(wrong.map((i) => i.text)).toEqual([]);
  });

  test("every directory has an api, notes and a summary", () => {
    const directories = [...new Set(filesIn(DOMAIN).map((file) => dirname(file)))];
    const missing = directories.flatMap((directory) =>
      ["api.ts", "summary.html", `${directory.split(/[\\/]/).at(-1)}.md`]
        .filter((name) => !existsSync(join(directory, name)))
        .map((name) => relative(DOMAIN, join(directory, name))),
    );
    expect(missing).toEqual([]);
  });
});
