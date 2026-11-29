# GREY MERIDIAN

A noir survival-RPG set in London, 2081, inspired by the world of *Blade Runner*.
A fan project, not affiliated with the film's owners.

Version **0.1 "First Shift"**: character creation, the Bankside district with
six locations, day and night, survival needs, rent, reputation, and the first
case, *The Runaway Steward*.

- Game design: [docs/DESIGN.md](docs/DESIGN.md)
- Art direction and image prompts: [docs/art/ART_DIRECTION.md](docs/art/ART_DIRECTION.md)
- Where to put images: [public/assets/README.md](public/assets/README.md)

## Playing

Once GitHub Pages is switched on (Settings → Pages → Source: **GitHub
Actions**), every change to `main` is published automatically.

## For developers

```bash
npm install
npm run dev     # local server with live reload
npm test        # rules tests + 25 random full play-throughs
npm run build   # production build in dist/
```

| Folder | Contents |
|---|---|
| `src/engine/` | Game rules: time, needs, checks, rent, saving, the Ink bridge |
| `src/content/` | Data: locations, actions, characters, backgrounds |
| `src/story/` | Dialogue and cases, written in [Ink](https://github.com/inkle/ink) |
| `src/ui/` | React screens |
| `build/` | Vite plugin that compiles the Ink story at build time |
| `tests/` | Vitest tests |

### Writing story

Story files are plain text in `src/story/*.ink`. Conventions:

- `Varley: text` shows a line spoken by a character (keys in `src/content/world.ts`).
- `EMPATHY: text` shows a skill's inner voice.
- A choice starting with `«PERSUADE 3»` is shown as a skill check with its chance.
- `#monitor:pulse=90;pupil=50;flush=40` shows the empathy kit readings.
- Game state is changed with functions like `~ rep("met", 5)`, `~ evidence("boat")`,
  `~ origin(3)`. The full list is at the top of `globals.ink`.
