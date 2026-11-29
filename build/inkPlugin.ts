// Compiles all .ink files in src/story into one story at build time.
// The game imports it as: import storyJson from "virtual:story".
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Compiler, CompilerOptions } from "inkjs/full";
import type { Plugin } from "vite";

export const STORY_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "../src/story");

/** globals.ink first, then the rest in alphabetical order. */
export function readStorySource(dir = STORY_DIR): string {
  const files = readdirSync(dir)
    .filter((f) => f.endsWith(".ink"))
    .sort((a, b) => (a === "globals.ink" ? -1 : b === "globals.ink" ? 1 : a.localeCompare(b)));
  return files.map((f) => `// ---- ${f} ----\n` + readFileSync(join(dir, f), "utf8")).join("\n\n");
}

export function compileStory(source: string): string {
  const errors: string[] = [];
  // ErrorType: 0 = author note, 1 = warning, 2 = error
  const onError = (message: string, type: number) => {
    if (type === 2) errors.push(message);
    else if (type === 1) console.warn("[ink warning] " + message);
  };
  const compiler = new Compiler(source, new CompilerOptions(null, [], false, onError, null));
  let story;
  try {
    story = compiler.Compile();
  } catch (e) {
    errors.push(String(e));
  }
  if (errors.length || !story) throw new Error("Ink compile failed:\n" + errors.join("\n"));
  return story.ToJson() as string;
}

export function inkPlugin(): Plugin {
  const id = "virtual:story";
  const resolved = "\0" + id;
  return {
    name: "grey-meridian-ink",
    resolveId(source) {
      return source === id ? resolved : null;
    },
    load(loadId) {
      if (loadId !== resolved) return null;
      for (const f of readdirSync(STORY_DIR)) this.addWatchFile(join(STORY_DIR, f));
      const json = compileStory(readStorySource());
      return `export default ${JSON.stringify(json)};`;
    },
  };
}
