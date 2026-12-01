// The Game object: holds state, runs actions and dialogue, saves and loads.
// The UI only calls these methods and redraws when notified.
import { availableActions, doAction, locationById, peopleHere } from "../content/locations";
import { log, SAVE_VERSION } from "./game";
import { StoryRunner, type ChoiceView, type Line } from "./story";
import { standoffRound, startStandoff, type StandoffAction, type StandoffState } from "./standoff";
import type { GameState } from "./types";

export interface Dialogue {
  lines: Line[];
  choices: ChoiceView[];
  done: boolean;
  /** A Standoff in progress inside this scene. */
  standoff?: StandoffState;
}

export const SAVE_PREFIX = "grey-meridian.save.";

export class Game {
  state: GameState;
  runner: StoryRunner;
  dialogue: Dialogue | null = null;
  private listeners = new Set<() => void>();
  revision = 0;

  constructor(state: GameState, storyJson: string) {
    this.state = state;
    this.runner = new StoryRunner(storyJson, () => this.state);
    this.runner.load(state.inkState);
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private changed() {
    this.revision++;
    for (const fn of this.listeners) fn();
  }

  get location() {
    return locationById(this.state.location);
  }

  /** Plays the next queued scene, if nothing else is happening. */
  runPending() {
    if (this.dialogue || this.state.gameOver) return;
    const next = this.state.pendingScenes.shift();
    if (next) this.startScene(next);
  }

  currentScene = "";

  startScene(knot: string) {
    this.currentScene = knot;
    this.runner.start(knot);
    this.dialogue = { lines: [], choices: [], done: false };
    this.advance();
  }

  /** In tests, story errors should fail loudly. In the game, they end the scene. */
  strict = false;

  private advance() {
    if (!this.dialogue) return;
    try {
      const lines = this.runner.continue();
      this.dialogue.lines.push(...lines);
      this.dialogue.choices = this.runner.choices();
      this.dialogue.done = this.runner.finished;
      const so = lines.find((l) => l.standoff)?.standoff;
      if (so && this.dialogue.done) {
        this.dialogue.standoff = startStandoff(so.opp, so.continueAt);
        this.dialogue.done = false;
      }
    } catch (e) {
      if (this.strict) throw e;
      console.error(`Story error in "${this.currentScene}":`, e);
      this.dialogue.lines.push({ text: "(The scene ends abruptly. A story error was logged.)", note: true });
      this.dialogue.choices = [];
      this.dialogue.done = true;
    }
    this.changed();
  }

  choose(index: number) {
    if (!this.dialogue) return;
    const c = this.dialogue.choices.find((x) => x.index === index);
    if (c) this.dialogue.lines.push({ text: c.text, speaker: "you", note: false });
    this.runner.choose(index);
    this.advance();
  }

  /** One round of a Standoff. */
  standoffAct(action: StandoffAction) {
    const st = this.dialogue?.standoff;
    if (!st || st.outcome) return;
    const out = standoffRound(this.state, st, action);
    this.dialogue!.lines.push(...out.map((text) => ({ text, combat: true }) as Line));
    this.changed();
  }

  /** After a Standoff: hand the result to Ink and carry on with the scene. */
  finishStandoff() {
    const d = this.dialogue;
    const st = d?.standoff;
    if (!d || !st?.outcome) return;
    d.standoff = undefined;
    if (this.state.gameOver) {
      d.done = true;
      this.changed();
      return;
    }
    this.runner.setVar("standoff_result", st.outcome);
    this.runner.start(st.continueAt);
    this.advance();
  }

  closeDialogue() {
    this.dialogue = null;
    this.autosave();
    this.changed();
    this.runPending();
  }

  doAction(actionId: string) {
    if (this.dialogue || this.state.gameOver) return;
    const loc = this.location;
    const a = availableActions(this.state, loc).find((x) => x.id === actionId);
    if (!a) return;
    const res = doAction(this.state, loc, a);
    if (res.ok && res.scene) this.startScene(res.scene);
    else {
      this.autosave();
      this.changed();
      this.runPending();
    }
  }

  talk(personId: string) {
    if (this.dialogue || this.state.gameOver) return;
    const p = peopleHere(this.state, this.location).find((x) => x.id === personId);
    if (p) this.startScene(p.scene);
  }

  travel(locationId: string) {
    if (this.dialogue || this.state.gameOver || locationId === this.state.location) return;
    this.state.location = locationId;
    if (locationId === "steps" && this.state.phase === 3) this.state.flags["night_river"] = true;
    log(this.state, `You go to ${locationById(locationId).short}.`, "info");
    this.changed();
  }

  // ---------- saving ----------

  serialize(): string {
    this.state.inkState = this.runner.save();
    return JSON.stringify(this.state);
  }

  autosave() {
    this.saveTo("auto");
  }

  saveTo(slot: string) {
    try {
      localStorage.setItem(SAVE_PREFIX + slot, this.serialize());
      return true;
    } catch {
      return false;
    }
  }

  static parse(json: string): GameState | null {
    try {
      const s = JSON.parse(json) as GameState;
      if (!s || s.version !== SAVE_VERSION || !s.player) return null;
      s.jobs ??= {};
      return s;
    } catch {
      return null;
    }
  }

  static readSlot(slot: string): GameState | null {
    try {
      const raw = localStorage.getItem(SAVE_PREFIX + slot);
      return raw ? Game.parse(raw) : null;
    } catch {
      return null;
    }
  }
}
