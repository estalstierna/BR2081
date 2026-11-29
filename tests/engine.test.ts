import { beforeAll, describe, expect, it } from "vitest";
import { compileStory, readStorySource } from "../build/inkPlugin";
import { availableActions, LOCATIONS, peopleHere } from "../src/content/locations";
import { Game } from "../src/engine/controller";
import { checkChance, newGame, passTime, setRng, sleep, type NewGameOptions } from "../src/engine/game";

let json = "";
beforeAll(() => {
  json = compileStory(readStorySource());
});

const opts: NewGameOptions = {
  name: "Test",
  pronouns: "they/them",
  portrait: 0,
  background: "bankside",
  item: "tin_horse",
  attrs: { grit: 2, nerve: 2, wits: 2, silver: 3, edge: 2 },
  difficulty: "downpour",
  permadeath: false,
};

function seeded(seed: number) {
  let x = seed || 1;
  return () => {
    x = (x * 1103515245 + 12345) % 2147483648;
    return x / 2147483648;
  };
}

describe("rules", () => {
  it("starts on Monday morning with a background bonus", () => {
    const s = newGame(opts);
    expect(s.day).toBe(1);
    expect(s.phase).toBe(0);
    expect(s.player.attrs.silver).toBe(4);
    expect(s.player.continuity).toBeGreaterThanOrEqual(35);
    expect(s.player.continuity).toBeLessThanOrEqual(65);
  });

  it("time passes and needs drop", () => {
    const s = newGame(opts);
    passTime(s, 2);
    expect(s.phase).toBe(2);
    expect(s.player.needs.hunger).toBeLessThan(70);
  });

  it("sleeping goes to next morning and restores fatigue", () => {
    const s = newGame(opts);
    s.phase = 3;
    s.player.needs.fatigue = 10;
    sleep(s);
    expect(s.day).toBe(2);
    expect(s.phase).toBe(0);
    expect(s.player.needs.fatigue).toBeGreaterThan(10);
  });

  it("charges rent on Monday of week two", () => {
    const s = newGame(opts);
    s.player.money = 500;
    for (let i = 0; i < 28; i++) {
      s.player.needs = { health: 100, hunger: 100, fatigue: 100, lungs: 100 };
      passTime(s, 1);
    }
    expect(s.day).toBe(8);
    expect(s.player.money).toBe(360);
  });

  it("skill chance goes up with attribute", () => {
    const s = newGame(opts);
    const low = checkChance(s, "tech", 3);
    s.player.attrs.wits = 5;
    expect(checkChance(s, "tech", 3)).toBeGreaterThan(low);
  });

  it("starving sends you to the clinic instead of killing you", () => {
    const s = newGame(opts);
    s.player.needs = { health: 5, hunger: 0, fatigue: 0, lungs: 10 };
    passTime(s, 1);
    expect(s.player.needs.health).toBe(40);
    expect(s.location).toBe("clinic");
    expect(s.gameOver).toBeNull();
  });
});

describe("full play-throughs with random choices", () => {
  for (let seed = 1; seed <= 25; seed++) {
    it(`seed ${seed} runs without errors`, () => {
      const rnd = seeded(seed);
      setRng(rnd);
      const store: Record<string, string> = {};
      (globalThis as never as { localStorage: unknown }).localStorage = {
        getItem: (k: string) => store[k] ?? null,
        setItem: (k: string, v: string) => (store[k] = v),
      };
      const g = new Game(newGame({ ...opts, item: ["photo", "watch", "tin_horse"][seed % 3] }), json);
      g.strict = true;
      g.runPending();
      const trail: string[] = [];
      try {
      for (let step = 0; step < 400 && !g.state.gameOver; step++) {
        if (g.dialogue) trail.push(g.currentScene + " " + (g.dialogue.lines.at(-1)?.text ?? "").slice(0, 50));
        if (g.dialogue) {
          if (g.dialogue.choices.length) {
            const c = g.dialogue.choices[Math.floor(rnd() * g.dialogue.choices.length)];
            g.choose(c.index);
          } else g.closeDialogue();
          continue;
        }
        const loc = g.location;
        const acts = availableActions(g.state, loc);
        const ppl = peopleHere(g.state, loc);
        const r = rnd();
        if (r < 0.25) g.travel(LOCATIONS[Math.floor(rnd() * LOCATIONS.length)].id);
        else if (r < 0.55 && ppl.length) g.talk(ppl[Math.floor(rnd() * ppl.length)].id);
        else if (acts.length) g.doAction(acts[Math.floor(rnd() * acts.length)].id);
        else g.travel("bunk");
      }
      } catch (e) {
        throw new Error(String(e).slice(0, 200) + "\n" + trail.slice(-4).join("\n"));
      }
      // Save and reload must work.
      const saved = g.serialize();
      const back = Game.parse(saved);
      expect(back).not.toBeNull();
      new Game(back!, json);
      setRng(Math.random);
    });
  }

  it("the case can be solved by following the leads", () => {
    setRng(() => 0); // every check succeeds
    const g = new Game(newGame(opts), json);
    g.strict = true;
    g.runPending();
    const finish = () => {
      while (g.dialogue) {
        if (g.dialogue.choices.length) g.choose(g.dialogue.choices[0].index);
        else g.closeDialogue();
      }
    };
    finish();
    expect(g.state.flags.case_active).toBe(true);
    g.travel("market");
    g.talk("bisi");
    // pick the Moll question, then the empathy option
    const pick = (needle: string) => {
      const c = g.dialogue!.choices.find((x) => x.text.includes(needle));
      expect(c, needle).toBeDefined();
      g.choose(c!.index);
    };
    pick("young woman");
    pick("protecting someone");
    pick("Leave");
    g.closeDialogue();
    expect(g.state.evidence).toContain("burn_gel");
    while (g.state.phase !== 2) passTime(g.state, 1);
    g.travel("clinic");
    g.talk("wren");
    pick("burned cheek");
    pick("before the Tallymen");
    pick("Promise");
    g.closeDialogue();
    expect(g.state.evidence).toContain("boat");
    passTime(g.state, 1);
    g.travel("steps");
    g.doAction("wait_boat");
    finish();
    expect(g.state.flags.case_resolved).toBe(true);
    setRng(Math.random);
  });
});
