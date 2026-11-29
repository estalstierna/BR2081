// Connects the Ink story to the game rules.
import { Story } from "inkjs";
import {
  addEvidence, addMerit, changeBaseline, changeMoney, changeNeed, changeRel, changeRep, clamp, log,
  passTime, promote, rollCheck, sleep,
} from "./game";
import { SKILLS, CHARACTERS } from "../content/world";
import type { FactionId, GameState, Need, Skill } from "./types";

export interface Line {
  text: string;
  speaker?: string; // CHARACTERS key, "you" or undefined (narration)
  voice?: string; // skill voice, e.g. "empathy"
  note?: boolean; // system note, e.g. a check result
  monitor?: { pulse: number; pupil: number; flush: number };
  /** A line from a Standoff round. */
  combat?: boolean;
  /** Starts a Standoff: opponent id and the Ink path to continue at. */
  standoff?: { opp: string; continueAt: string };
}

export interface ChoiceView {
  index: number;
  text: string;
  check?: { skill: Skill; difficulty: number };
}

const CHECK_RE = /^«([A-Z]+) (\d)»\s*/;

export function parseChoice(index: number, raw: string): ChoiceView {
  const m = raw.match(CHECK_RE);
  if (m) {
    const skill = m[1].toLowerCase() as Skill;
    if (SKILLS[skill]) return { index, text: raw.replace(CHECK_RE, ""), check: { skill, difficulty: Number(m[2]) } };
  }
  return { index, text: raw };
}

export class StoryRunner {
  story: Story;
  private notes: Line[] = [];

  constructor(json: string, private get: () => GameState) {
    this.story = new Story(json);
    this.bind();
  }

  private bind() {
    const st = this.story;
    const s = () => this.get();
    const pure = (name: string, fn: (...a: never[]) => unknown) => st.BindExternalFunction(name, fn as never, true);
    const act = (name: string, fn: (...a: never[]) => unknown) => st.BindExternalFunction(name, fn as never, false);

    pure("flag", (n: string) => !!s().flags[n]);
    act("set_flag", (n: string) => {
      s().flags[n] = true;
    });
    act("clear_flag", (n: string) => {
      s().flags[n] = false;
    });
    act("rep", (f: string, n: number) => {
      changeRep(s(), f as FactionId, n);
    });
    act("rel", (who: string, n: number) => {
      changeRel(s(), who, n);
    });
    pure("relation", (who: string) => s().rel[who] ?? 0);
    act("money", (n: number) => {
      if (n < 0 && !changeMoney(s(), n)) return false;
      if (n > 0) changeMoney(s(), n);
      this.notes.push({ text: n > 0 ? `+₥${n}` : `−₥${-n}`, note: true });
      return true;
    });
    pure("cash", () => s().player.money);
    act("merit", (n: number) => {
      addMerit(s(), n);
      if (n) this.notes.push({ text: `${n > 0 ? "+" : ""}${n} Merit`, note: true });
    });
    act("baseline", (n: number) => {
      changeBaseline(s(), n);
      if (n) this.notes.push({ text: `Baseline ${n > 0 ? "+" : ""}${n}`, note: true });
    });
    act("need", (which: string, n: number) => {
      changeNeed(s(), which as Need, n);
    });
    act("check", (skill: string, diff: number) => {
      const ok = rollCheck(s(), skill as Skill, diff);
      const name = SKILLS[skill as Skill]?.name ?? skill;
      this.notes.push({ text: `${name.toUpperCase()} ${diff} — ${ok ? "Success" : "Failure"}`, note: true });
      return ok;
    });
    act("evidence", (id: string) => {
      if (!s().evidence.includes(id)) this.notes.push({ text: "New evidence added to the case.", note: true });
      addEvidence(s(), id);
    });
    pure("got_evidence", (id: string) => s().evidence.includes(id));
    pure("evidence_count", () => s().evidence.length);
    act("pass_time", (n: number) => {
      passTime(s(), n);
    });
    act("sleep_now", () => {
      sleep(s());
    });
    act("origin", (n: number) => {
      // Hidden on purpose: no note.
      s().player.continuity = clamp(s().player.continuity + n, 0, 100);
    });
    pure("phase", () => s().phase);
    pure("day", () => s().day);
    pure("player_name", () => s().player.name);
    pure("player_item", () => s().player.item);
    pure("player_bg", () => s().player.background);
    pure("rank", () => s().player.rank);
    pure("attr", (a: string) => s().player.attrs[a as keyof GameState["player"]["attrs"]] ?? 0);
    pure("has_mask", () => s().player.hasMask);
    act("goto", (loc: string) => {
      s().location = loc;
    });
    act("promote", () => promote(s()));
    pure("today", (n: string) => !!s().daily["ink." + n]);
    act("mark_today", (n: string) => {
      s().daily["ink." + n] = true;
    });
    act("note", (t: string) => {
      log(s(), t, "info");
    });
  }

  start(knot: string) {
    this.story.ChoosePathString(knot);
  }

  setVar(name: string, value: string | number | boolean) {
    this.story.variablesState.$(name, value);
  }

  /** Runs until the next choice or the end. */
  continue(): Line[] {
    const lines: Line[] = [];
    while (this.story.canContinue) {
      const text = (this.story.Continue() ?? "").trim();
      lines.push(...this.notes);
      this.notes = [];
      if (!text) continue;
      const line: Line = { text };
      for (const tag of this.story.currentTags ?? []) {
        const [k, v = ""] = tag.split(":").map((x) => x.trim());
        if (k === "speaker") line.speaker = v;
        else if (k === "standoff") {
          const [opp, continueAt] = v.split(">").map((x) => x.trim());
          line.standoff = { opp, continueAt };
        }
        else if (k === "voice") line.voice = v;
        else if (k === "monitor") {
          const m: Record<string, number> = {};
          for (const part of v.split(";")) {
            const [mk, mv] = part.split("=");
            m[mk.trim()] = Number(mv);
          }
          line.monitor = { pulse: m.pulse ?? 0, pupil: m.pupil ?? 0, flush: m.flush ?? 0 };
        }
      }
      // "Name: text" works for known characters, "You: text" for the player,
      // and "EMPATHY: text" for a skill voice.
      if (!line.speaker && !line.voice) {
        const m = text.match(/^([A-Z][A-Za-z]+): (.*)$/);
        if (m) {
          const key = m[1].toLowerCase();
          if (CHARACTERS[key] || key === "you") {
            line.speaker = key;
            line.text = m[2];
          } else if (m[1] === m[1].toUpperCase() && SKILLS[key as Skill]) {
            line.voice = key;
            line.text = m[2];
          }
        }
      }
      lines.push(line);
    }
    lines.push(...this.notes);
    this.notes = [];
    return lines;
  }

  choices(): ChoiceView[] {
    return this.story.currentChoices.map((c) => parseChoice(c.index, c.text));
  }

  choose(i: number) {
    this.story.ChooseChoiceIndex(i);
  }

  get finished() {
    return !this.story.canContinue && this.story.currentChoices.length === 0;
  }

  save(): string {
    return this.story.state.ToJson();
  }

  load(json: string | null) {
    if (json) this.story.state.LoadJson(json);
  }
}
