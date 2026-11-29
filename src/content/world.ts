// Static game data: attributes, skills, backgrounds, factions, ranks.
import type { Attribute, Difficulty, FactionId, Skill } from "../engine/types";

export const PHASES = ["Morning", "Afternoon", "Evening", "Night"] as const;
export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const ATTRIBUTES: Record<Attribute, { name: string; desc: string }> = {
  grit: { name: "Grit", desc: "Body, toughness, enduring." },
  nerve: { name: "Nerve", desc: "Calm under pressure, will." },
  wits: { name: "Wits", desc: "Observation, reasoning, tech." },
  silver: { name: "Silver", desc: "Charm, lies, reading people." },
  edge: { name: "Edge", desc: "Reflexes, weapons, driving." },
};

export const SKILLS: Record<Skill, { name: string; attr: Attribute }> = {
  endurance: { name: "Endurance", attr: "grit" },
  athletics: { name: "Athletics", attr: "grit" },
  intimidate: { name: "Intimidate", attr: "grit" },
  composure: { name: "Composure", attr: "nerve" },
  interrogation: { name: "Interrogation", attr: "nerve" },
  resist: { name: "Resist", attr: "nerve" },
  investigation: { name: "Investigation", attr: "wits" },
  tech: { name: "Tech", attr: "wits" },
  medicine: { name: "Medicine", attr: "wits" },
  persuade: { name: "Persuade", attr: "silver" },
  deceive: { name: "Deceive", attr: "silver" },
  empathy: { name: "Empathy", attr: "silver" },
  firearms: { name: "Firearms", attr: "edge" },
  melee: { name: "Melee", attr: "edge" },
  piloting: { name: "Piloting", attr: "edge" },
};

export interface Background {
  id: string;
  name: string;
  desc: string;
  bonus: Partial<Record<Attribute, number>>;
  memory: string;
}

export const BACKGROUNDS: Background[] = [
  {
    id: "bankside",
    name: "Bankside Born",
    desc: "You grew up under the Waterloo arches. You know every stall and every shortcut.",
    bonus: { silver: 1 },
    memory: "Your mother's laugh over the hiss of the noodle pots. The smell of wet brick.",
  },
  {
    id: "wharf",
    name: "Wharf Orphan",
    desc: "Raised on the stilts of the Drowned East. You can swim, steer a boat and take a punch.",
    bonus: { grit: 1 },
    memory: "Cold water to your chest. Someone pulling you onto a boat by your collar.",
  },
  {
    id: "offworld",
    name: "Off-World Returnee",
    desc: "Two years in the colonies. You came back with quick hands and bad dreams.",
    bonus: { edge: 1 },
    memory: "A red sky. The silence after the drills stop. A launch window you nearly missed.",
  },
  {
    id: "washout",
    name: "Meridian Washout",
    desc: "You had a desk in the Needle once. You know how the machine thinks.",
    bonus: { wits: 1 },
    memory: "Clean air. A lanyard with your face on it. The day it stopped opening doors.",
  },
  {
    id: "guild",
    name: "Guild Family",
    desc: "Union stock. Your aunt still organises dockers. You don't scare easily.",
    bonus: { nerve: 1 },
    memory: "Your aunt on a crate in the rain, shouting, and a thousand people shouting back.",
  },
];

export const ITEMS: { id: string; name: string; desc: string }[] = [
  { id: "photo", name: "A faded photograph", desc: "A woman at a kitchen window. You think she's your mother." },
  { id: "music_box", name: "A music box", desc: "It plays four bars of a song nobody else seems to know." },
  { id: "watch", name: "A wind-up watch", desc: "It runs four minutes slow. You never fix it." },
  { id: "tin_horse", name: "A tin horse", desc: "A child's toy, the paint worn away by your thumb." },
  { id: "flower", name: "A pressed flower", desc: "A real daisy, pressed flat in plastic. Real flowers are rare now." },
];

export const FACTIONS: Record<FactionId, { name: string; short: string }> = {
  meridian: { name: "Meridian Holdings", short: "Meridian" },
  met: { name: "The Met", short: "Met" },
  tallymen: { name: "The Tallymen", short: "Tallymen" },
  lantern: { name: "The Lantern", short: "Lantern" },
  tide: { name: "The Tide", short: "Tide" },
  guild: { name: "The Guild of Hands", short: "Guild" },
  restoration: { name: "The Restoration", short: "Restoration" },
  assembly: { name: "The Assembly", short: "Assembly" },
};

export const START_REP: Record<FactionId, number> = {
  meridian: 0, met: 5, tallymen: 0, lantern: -20, tide: 0, guild: 5, restoration: 0, assembly: 0,
};

export const CHARACTERS: Record<string, { name: string; short: string; title: string; initials: string; hue: number }> = {
  okafor: { name: "Adaeze Okafor-Lyle", short: "Okafor-Lyle", title: "Chief Inspector", initials: "OL", hue: 30 },
  varley: { name: "Tom Varley", short: "Varley", title: "Sergeant", initials: "TV", hue: 40 },
  wren: { name: "Wren", short: "Wren", title: "Night-clinic nurse", initials: "W", hue: 185 },
  pryce: { name: "Halloran Pryce", short: "Pryce", title: "Meridian Liaison", initials: "HP", hue: 190 },
  bisi: { name: "Auntie Bisi", short: "Bisi", title: "Noodle stall", initials: "AB", hue: 25 },
  moll: { name: "Moll", short: "Moll", title: "M4 Steward", initials: "M", hue: 0 },
  cutter: { name: "Cutter", short: "Cutter", title: "Tide boatman", initials: "C", hue: 200 },
  pip: { name: "Pip", short: "Pip", title: "Market kid", initials: "P", hue: 20 },
  ox: { name: "Ox", short: "Ox", title: "M2 Porter", initials: "OX", hue: 0 },
  doyle: { name: "Harry Doyle", short: "Doyle", title: "Guild docker", initials: "HD", hue: 45 },
  kaur: { name: "Mrs Kaur", short: "Kaur", title: "Worried mother", initials: "K", hue: 280 },
  dev: { name: "Dev Kaur", short: "Dev", title: "Wants to go off-world", initials: "DK", hue: 260 },
  sallow: { name: "Mr Sallow", short: "Sallow", title: "Meridian Housing bailiff", initials: "S", hue: 190 },
  mugger: { name: "Masked man", short: "Masked man", title: "Armed robber", initials: "?", hue: 0 },
  heavy: { name: "Bill", short: "Bill", title: "Tide heavy", initials: "B", hue: 200 },
  crane: { name: "Silas Crane", short: "Crane", title: "Inspector, Tallymen", initials: "SC", hue: 210 },
  dougie: { name: "Dougie", short: "Dougie", title: "Landlord, the Drowned Duck", initials: "D", hue: 35 },
};

export const RANKS = [
  "Probationary Constable",
  "Constable",
  "Detective Constable",
  "Detective Sergeant",
  "Detective Inspector",
  "Chief Inspector",
];
/** Merit needed to be promoted to rank[i]. */
export const RANK_MERIT = [0, 10, 30, 60, 100, 160];

export const DIFFICULTY: Record<Difficulty, { name: string; desc: string; decay: number; price: number }> = {
  drizzle: { name: "Drizzle", desc: "For the story. Needs drop slowly, money goes further.", decay: 0.65, price: 0.75 },
  downpour: { name: "Downpour", desc: "The intended experience. Money is always a little short.", decay: 1, price: 1 },
  surge: { name: "Surge", desc: "Every choice hurts. Fast needs, high prices.", decay: 1.35, price: 1.3 },
};

export const RENT = 140; // per week, before difficulty
export const WEEKLY_INTEREST = 0.02;
