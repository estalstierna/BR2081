// The Standoff: short, turn-based, lethal confrontations (design doc 5.7).
// Ink starts one with a line tagged  #standoff:<opponent>><knot.stitch>
// and the result is passed back to that stitch in the Ink variable standoff_result.
import { OPPONENTS, type Opponent } from "../content/opponents";
import { changeNeed, checkChance, clamp, random, rollCheck } from "./game";
import type { GameState, Skill } from "./types";

export type StandoffAction = "talk" | "threaten" | "cover" | "aim" | "shoot" | "rush" | "flee";
export type StandoffOutcome = "talked" | "subdued" | "shot" | "fled" | "escaped" | "beaten";

export interface StandoffState {
  opp: Opponent;
  continueAt: string;
  round: number;
  maxRounds: number;
  oppHits: number;
  resolve: number;
  cover: boolean;
  aimed: boolean;
  agitated: boolean;
  outcome?: StandoffOutcome;
}

export interface ActionInfo {
  id: StandoffAction;
  label: string;
  hint: string;
  skill?: Skill;
  difficulty?: number;
}

type Rand = () => number;

export function startStandoff(oppId: string, continueAt: string): StandoffState {
  const opp = OPPONENTS[oppId];
  if (!opp) throw new Error(`Unknown opponent "${oppId}"`);
  return {
    opp,
    continueAt,
    round: 1,
    maxRounds: 4,
    oppHits: opp.hits,
    resolve: opp.resolve,
    cover: false,
    aimed: false,
    agitated: false,
  };
}

const talkDifficulty = (st: StandoffState) => clamp(Math.ceil(st.resolve / 25) + st.opp.talkMod, 1, 5);
const threatDifficulty = (st: StandoffState) => clamp(Math.ceil(st.resolve / 25) + st.opp.threatMod, 1, 5);

export function standoffActions(st: StandoffState): ActionInfo[] {
  const list: ActionInfo[] = [
    { id: "talk", label: "Talk them down", hint: "Lowers their resolve.", skill: "persuade", difficulty: talkDifficulty(st) },
    { id: "threaten", label: "Threaten", hint: "Faster, but can make things worse.", skill: "intimidate", difficulty: threatDifficulty(st) },
  ];
  if (!st.cover) list.push({ id: "cover", label: "Take cover", hint: "Much harder to hit you." });
  if (!st.aimed) list.push({ id: "aim", label: "Aim", hint: "Your next shot is easier." });
  list.push({ id: "shoot", label: "Shoot", hint: "Lethal. Draws attention.", skill: "firearms", difficulty: st.aimed ? 2 : 3 });
  list.push({ id: "rush", label: "Rush them", hint: "Close in and take them down.", skill: "melee", difficulty: st.opp.weapon === "gun" ? 4 : st.oppHits < st.opp.hits ? 2 : 3 });
  list.push({ id: "flee", label: "Back off", hint: "Get out of here.", skill: "athletics", difficulty: 2 });
  return list;
}

export function actionChance(s: GameState, a: ActionInfo) {
  return a.skill && a.difficulty ? checkChance(s, a.skill, a.difficulty) : 1;
}

/** Chance that the opponent hits you this round. */
export function enemyHitChance(st: StandoffState) {
  return clamp(0.25 + st.opp.attack * 0.08 - (st.cover ? 0.3 : 0) + (st.agitated ? 0.15 : 0), 0.05, 0.9);
}

/** Plays one round. Returns lines describing what happened. */
export function standoffRound(s: GameState, st: StandoffState, action: StandoffAction, rand: Rand = random): string[] {
  if (st.outcome) return [];
  const out: string[] = [];
  const a = standoffActions(st).find((x) => x.id === action);
  if (!a) return [];
  const ok = a.skill && a.difficulty ? rollCheck(s, a.skill, a.difficulty) : true;
  const tag = a.skill ? ` [${a.skill.toUpperCase()} ${a.difficulty}: ${ok ? "success" : "failure"}]` : "";
  st.agitated = false;
  const name = st.opp.name;

  switch (action) {
    case "talk":
      if (ok) {
        st.resolve -= 35 + s.player.attrs.nerve * 5;
        out.push(`You keep your voice low and steady. ${name} hesitates.${tag}`);
      } else {
        st.resolve -= 5;
        out.push(`The words come out wrong. ${name} doesn't buy it.${tag}`);
      }
      break;
    case "threaten":
      if (ok) {
        st.resolve -= 45 + s.player.attrs.grit * 5;
        out.push(`You tell ${name} exactly what happens next. They believe you.${tag}`);
      } else {
        st.agitated = true;
        out.push(`${name} laughs, and it's an ugly sound. You've made them angry.${tag}`);
      }
      break;
    case "cover":
      st.cover = true;
      out.push("You get behind something solid.");
      break;
    case "aim":
      st.aimed = true;
      out.push("You draw and steady your aim.");
      break;
    case "shoot":
      st.aimed = false;
      if (ok) {
        st.oppHits -= 2;
        out.push(`The shot is deafening under the arches. ${name} goes down.${tag}`);
      } else {
        st.agitated = true;
        out.push(`The shot goes wide and sparks off the brick.${tag}`);
      }
      break;
    case "rush":
      st.cover = false;
      if (ok) {
        st.oppHits -= 1;
        if (st.oppHits <= 1 || st.resolve <= 50) {
          st.outcome = "subdued";
          out.push(`You close the distance and take ${name} down hard. It's over.${tag}`);
          return out;
        }
        out.push(`You slam into ${name}. They stagger, but they're still up.${tag}`);
      } else {
        st.agitated = true;
        out.push(`You lunge and miss. Now you're close, and open.${tag}`);
      }
      break;
    case "flee":
      if (ok) {
        st.outcome = "fled";
        out.push(`You back away into the crowd and the steam.${tag}`);
        return out;
      }
      out.push(`You try to back off, but ${name} keeps pace.${tag}`);
      break;
  }

  if (st.oppHits <= 0) {
    st.outcome = "shot";
    return out;
  }
  if (st.resolve <= 0) {
    st.outcome = "talked";
    out.push(`${name} lowers ${st.opp.weapon === "fists" ? "their fists" : "the " + st.opp.weapon}. It's over.`);
    return out;
  }

  // The opponent's turn.
  if (st.resolve <= 30 && rand() < 0.5) {
    st.outcome = "escaped";
    out.push(`${name} turns and runs.`);
    return out;
  }
  if (rand() < enemyHitChance(st)) {
    const base = st.opp.weapon === "gun" ? 40 : st.opp.weapon === "knife" ? 28 : 15;
    const dmg = Math.round(base + (rand() - 0.5) * 10);
    changeNeed(s, "health", -dmg);
    out.push(`${name} ${st.opp.weapon === "fists" ? "lands a punch" : "catches you"}. (−${dmg} health)`);
    if (s.player.needs.health <= 12) {
      if (!s.permadeath) s.player.needs.health = Math.max(s.player.needs.health, 1);
      st.outcome = "beaten";
      out.push("Your legs go. The cobbles come up to meet you.");
      return out;
    }
  } else {
    out.push(`${name} ${st.opp.weapon === "fists" ? "swings" : "strikes"} and misses.`);
  }

  st.round += 1;
  if (st.round > st.maxRounds) {
    st.outcome = "escaped";
    out.push(`${name} sees a gap and is gone.`);
  }
  return out;
}
