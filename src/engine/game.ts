// Game rules. Everything here changes a GameState in place.
import {
  BACKGROUNDS, DIFFICULTY, PHASES, RANK_MERIT, RANKS, RENT, SKILLS, START_REP, WEEKLY_INTEREST,
} from "../content/world";
import type { Attribute, Difficulty, FactionId, GameState, Need, Phase, Skill } from "./types";

export const SAVE_VERSION = 1;
export const CASE_DEADLINE_DAY = 5;

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export type Rng = () => number;
let rng: Rng = Math.random;
/** For tests: make dice predictable. */
export function setRng(r: Rng) {
  rng = r;
}
/** The game's dice. Everything random goes through this. */
export const random = () => rng();

export interface NewGameOptions {
  name: string;
  pronouns: string;
  portrait: number;
  background: string;
  item: string;
  attrs: Record<Attribute, number>;
  difficulty: Difficulty;
  permadeath: boolean;
}

export function newGame(o: NewGameOptions): GameState {
  const bg = BACKGROUNDS.find((b) => b.id === o.background) ?? BACKGROUNDS[0];
  const attrs = { ...o.attrs };
  for (const [k, v] of Object.entries(bg.bonus)) attrs[k as Attribute] = clamp(attrs[k as Attribute] + (v ?? 0), 1, 5);
  return {
    version: SAVE_VERSION,
    difficulty: o.difficulty,
    permadeath: o.permadeath,
    day: 1,
    phase: 0,
    location: "bunk",
    player: {
      name: o.name.trim() || "Ash",
      pronouns: o.pronouns,
      portrait: o.portrait,
      background: bg.id,
      item: o.item,
      attrs,
      skillXp: {},
      needs: { health: 100, hunger: 70, fatigue: 80, lungs: 85 },
      baseline: 80,
      money: o.difficulty === "drizzle" ? 160 : o.difficulty === "surge" ? 80 : 120,
      debt: 2400,
      hasMask: false,
      rank: 0,
      merit: 0,
      continuity: 35 + Math.floor(rng() * 31),
    },
    rep: { ...START_REP },
    rel: { okafor: 0, varley: 10, wren: 0, pryce: 0, bisi: o.background === "bankside" ? 20 : 0, dougie: 0, moll: 0 },
    flags: {},
    evidence: [],
    missedRent: 0,
    daily: {},
    log: [],
    inkState: null,
    pendingScenes: ["intro"],
    gameOver: null,
  };
}

// ---------- small helpers ----------

export function log(s: GameState, text: string, kind?: "good" | "bad" | "info") {
  s.log.unshift({ day: s.day, phase: s.phase, text, kind });
  if (s.log.length > 200) s.log.length = 200;
}

export const price = (s: GameState, base: number) => Math.round(base * DIFFICULTY[s.difficulty].price);

/** Pay for one shift, by rank. */
export const wage = (s: GameState) => 55 + 15 * s.player.rank;

/** Weekly rent for where you live now. */
export const rent = (s: GameState) => price(s, s.flags["housing_flat"] ? FLAT_RENT : RENT);
export const FLAT_RENT = 220;
export const FLAT_DEPOSIT = 100;

export function changeNeed(s: GameState, need: Need, amount: number) {
  s.player.needs[need] = clamp(s.player.needs[need] + amount, 0, 100);
}

export function changeBaseline(s: GameState, amount: number) {
  s.player.baseline = clamp(s.player.baseline + amount, 0, 100);
  if (amount <= -5) log(s, `Baseline drifts (${amount}).`, "bad");
  if (amount >= 5) log(s, `You feel steadier (+${amount} Baseline).`, "good");
}

/** Positive adds money. Negative spends it; returns false if not enough. */
export function changeMoney(s: GameState, amount: number): boolean {
  if (amount < 0 && s.player.money + amount < 0) return false;
  s.player.money += amount;
  return true;
}

export function changeRep(s: GameState, f: FactionId, amount: number) {
  s.rep[f] = clamp((s.rep[f] ?? 0) + amount, -100, 100);
}

export function changeRel(s: GameState, who: string, amount: number) {
  s.rel[who] = clamp((s.rel[who] ?? 0) + amount, -100, 100);
}

export function addMerit(s: GameState, amount: number) {
  s.player.merit = Math.max(0, s.player.merit + amount);
  const next = s.player.rank + 1;
  if (next < RANKS.length && s.player.merit >= RANK_MERIT[next] && !s.flags["promotion_ready"]) {
    s.flags["promotion_ready"] = true;
  }
}

export function promote(s: GameState): boolean {
  const next = s.player.rank + 1;
  if (next >= RANKS.length) return false;
  s.player.rank = next;
  s.flags["promotion_ready"] = false;
  log(s, `Promoted to ${RANKS[next]}. Your shift pay is now ₥${wage(s)}.`, "good");
  if (!s.flags["housing_flat"] && !s.flags["flat_offer"]) {
    s.flags["flat_offer"] = true;
    log(s, "Meridian Housing offers you a flat on Roupell Street. See your capsule.", "info");
  }
  // Maybe ready for the next one already.
  addMerit(s, 0);
  return true;
}

export const repWord = (v: number) =>
  v <= -60 ? "Hated" : v <= -30 ? "Hostile" : v <= -10 ? "Wary" : v < 10 ? "Neutral" : v < 30 ? "Known" : v < 60 ? "Trusted" : "Honoured";

// ---------- skills ----------

export function skillLevel(s: GameState, skill: Skill) {
  return Math.min(3, Math.floor((s.player.skillXp[skill] ?? 0) / 3));
}

export function skillValue(s: GameState, skill: Skill) {
  let v = s.player.attrs[SKILLS[skill].attr] + skillLevel(s, skill);
  if (s.player.needs.fatigue < 20) v -= 1;
  if (s.player.needs.hunger < 15) v -= 1;
  if (s.player.baseline < 40) v -= 1;
  return v;
}

/** Chance (0..1) to pass a check of the given difficulty. */
export function checkChance(s: GameState, skill: Skill, difficulty: number) {
  return clamp(0.55 + (skillValue(s, skill) - difficulty) * 0.15, 0.05, 0.95);
}

export function rollCheck(s: GameState, skill: Skill, difficulty: number): boolean {
  const ok = rng() < checkChance(s, skill, difficulty);
  s.player.skillXp[skill] = (s.player.skillXp[skill] ?? 0) + 1;
  return ok;
}

// ---------- time ----------

export const phaseName = (p: Phase) => PHASES[p];

function decayOnePhase(s: GameState, asleep: boolean) {
  const d = DIFFICULTY[s.difficulty].decay;
  const n = s.player.needs;
  changeNeed(s, "hunger", -(asleep ? 4 : 9) * d);
  if (asleep) changeNeed(s, "fatigue", s.flags["housing_flat"] ? 30 : 24);
  else changeNeed(s, "fatigue", -7 * d);
  if (!asleep && !s.player.hasMask) changeNeed(s, "lungs", -3 * d);
  if (asleep || s.player.hasMask) changeNeed(s, "lungs", 2);
  if (n.hunger <= 0) changeNeed(s, "health", -6 * d);
  if (n.fatigue <= 0) changeNeed(s, "health", -6 * d);
  if (n.lungs < 25) changeNeed(s, "health", -3 * d);
  if (n.hunger < 20 || n.fatigue < 20) s.player.baseline = clamp(s.player.baseline - 1, 0, 100);
}

/** Moves the clock forward. Handles new days, rent and deadlines. */
export function passTime(s: GameState, phases: number, asleep = false) {
  for (let i = 0; i < phases; i++) {
    decayOnePhase(s, asleep);
    if (s.phase === 3) {
      s.phase = 0;
      s.day += 1;
      onNewDay(s);
    } else {
      s.phase = (s.phase + 1) as Phase;
    }
  }
  checkStatus(s);
}

/** Sleep until next morning. */
export function sleep(s: GameState) {
  const toMorning = 4 - s.phase;
  passTime(s, toMorning, true);
  if (s.flags["housing_flat"]) changeBaseline(s, 3);
  log(s, `You sleep. ${weekday(s.day)} morning, day ${s.day}.`, "info");
}

export const weekday = (day: number) =>
  ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][(day - 1) % 7];

function onNewDay(s: GameState) {
  s.daily = {};
  // Weekly: rent and interest every Monday after the first.
  if (s.day > 1 && (s.day - 1) % 7 === 0) {
    s.player.debt = Math.round(s.player.debt * (1 + WEEKLY_INTEREST));
    const due = rent(s);
    if (changeMoney(s, -due)) {
      log(s, `Rent paid to Meridian Housing: ₥${due}.`, "info");
      s.missedRent = 0;
    } else {
      s.missedRent += 1;
      s.player.debt += due;
      changeRep(s, "meridian", -10);
      changeBaseline(s, -5);
      log(s, `You couldn't pay rent. ₥${due} added to your debt.`, "bad");
      if (s.missedRent >= 3) {
        s.gameOver = {
          title: "Evicted",
          text: "Three missed rents. Meridian Housing changes the code on your capsule while you're out. Your badge goes with it. The city doesn't notice.",
        };
      }
    }
    s.pendingScenes.push("baseline_weekly");
  }
  // The runaway case has a deadline.
  if (s.flags["case_active"] && !s.flags["case_resolved"] && s.day > CASE_DEADLINE_DAY) {
    s.flags["case_resolved"] = true;
    s.flags["case_failed"] = true;
    s.pendingScenes.push("case_runaway_failed");
  }
}

export function checkStatus(s: GameState) {
  if (s.gameOver) return;
  if (s.player.needs.health <= 0) {
    if (s.permadeath) {
      s.gameOver = {
        title: "End of Watch",
        text: "They find you in the morning, where the rain had left you. Lambeth Station sends a wreath made of plastic lilies. Somebody new gets your capsule by the weekend.",
      };
      return;
    }
    s.player.needs.health = 40;
    s.player.needs.hunger = Math.max(s.player.needs.hunger, 40);
    s.player.needs.fatigue = Math.max(s.player.needs.fatigue, 50);
    const bill = price(s, 80);
    if (!changeMoney(s, -bill)) s.player.debt += bill;
    changeBaseline(s, -10);
    s.day += 1;
    s.phase = 0;
    onNewDay(s);
    s.location = "clinic";
    log(s, `You collapse and wake up in the night clinic. Bill: ₥${bill}.`, "bad");
    s.pendingScenes.push("hospital");
  }
  if (s.player.baseline <= 15) {
    s.gameOver = {
      title: "Suspended",
      text: "Your Baseline falls outside tolerance. Halloran Pryce takes your badge himself, gently, as if it might break. 'A special review,' he says. 'Nothing to worry about.' You are never seen at Lambeth Station again.",
    };
  }
}

export function addEvidence(s: GameState, id: string) {
  if (!s.evidence.includes(id)) s.evidence.push(id);
}
