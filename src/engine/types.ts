// Core data types for Grey Meridian. The whole game is one GameState object.

export type Attribute = "grit" | "nerve" | "wits" | "silver" | "edge";
export type Need = "health" | "hunger" | "fatigue" | "lungs";
export type Difficulty = "drizzle" | "downpour" | "surge";
export type Phase = 0 | 1 | 2 | 3; // Morning, Afternoon, Evening, Night

export type Skill =
  | "endurance" | "athletics" | "intimidate"
  | "composure" | "interrogation" | "resist"
  | "investigation" | "tech" | "medicine"
  | "persuade" | "deceive" | "empathy"
  | "firearms" | "melee" | "piloting";

export type FactionId =
  | "meridian" | "met" | "tallymen" | "lantern"
  | "tide" | "guild" | "restoration" | "assembly";

export interface Player {
  name: string;
  pronouns: string;
  portrait: number;
  background: string;
  item: string;
  attrs: Record<Attribute, number>;
  skillXp: Partial<Record<Skill, number>>;
  needs: Record<Need, number>; // 0..100, higher is better
  baseline: number; // 0..100
  money: number;
  debt: number;
  hasMask: boolean;
  rank: number;
  merit: number;
  /** Hidden. 0 = human, 100 = replicant. Never shown to the player. */
  continuity: number;
}

export interface LogEntry {
  day: number;
  phase: Phase;
  text: string;
  kind?: "good" | "bad" | "info";
}

export interface GameState {
  version: number;
  difficulty: Difficulty;
  permadeath: boolean;
  day: number; // starts at 1
  phase: Phase;
  location: string;
  player: Player;
  rep: Record<FactionId, number>;
  rel: Record<string, number>;
  flags: Record<string, boolean>;
  evidence: string[];
  missedRent: number;
  /** Day each patrol job was last taken (job id -> day). */
  jobs?: Record<string, number>;
  /** Things done "once per day", reset every morning. */
  daily: Record<string, boolean>;
  log: LogEntry[];
  inkState: string | null;
  /** Ink knot to run as soon as the player is free (queued events). */
  pendingScenes: string[];
  gameOver: null | { title: string; text: string };
}
