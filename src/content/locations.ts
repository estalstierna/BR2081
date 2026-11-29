// Bankside: locations, what you can do there and who is around.
import {
  changeBaseline, changeNeed, changeMoney, changeRep, addMerit, log, passTime, price, sleep, wage,
  FLAT_DEPOSIT, FLAT_RENT,
} from "../engine/game";
import { availableJobs, jobsToday, JOBS_PER_DAY, takeJob } from "./jobs";
import type { GameState, Phase } from "../engine/types";

export interface Action {
  id: string;
  label: string;
  hint?: string;
  /** Money cost before difficulty. */
  cost?: number;
  /** Phases this takes. */
  time?: number;
  phases?: Phase[];
  when?: (s: GameState) => boolean;
  /** Runs if the player can afford it. Return text for the log. */
  run?: (s: GameState) => string | void;
  /** Ink knot to play after run (or a function that picks one). */
  scene?: string | ((s: GameState) => string | undefined);
  /** Once per day. */
  daily?: boolean;
}

export interface Person {
  id: string; // key in CHARACTERS
  scene: string; // ink knot
  phases?: Phase[];
  when?: (s: GameState) => boolean;
}

export interface Location {
  id: string;
  name: string;
  short: string;
  desc: string[]; // by phase, or one for all
  /** Position on the district map, in percent of its width and height. */
  map: { x: number; y: number };
  hue: number; // placeholder art colour
  actions: Action[];
  people: Person[];
  /** Hidden from the map when false. */
  shown?: (s: GameState) => boolean;
}

const DAY: Phase[] = [0, 1];
const LATE: Phase[] = [2, 3];

const SHIFT_TEXTS = [
  "You stand at the Waterloo checkpoint for six hours scanning Labour Cards. Every face looks tired. Every card is valid.",
  "A domestic in the Lower Marsh stacks. Nobody wants to press charges. You write it up anyway.",
  "You chase a pickpocket through the arches and lose him in the steam. Varley laughs for an hour.",
  "Paperwork. Meridian has changed the incident form again. It now has a field for 'productivity impact'.",
  "A flooded basement, a dead dog, a crying landlord. You file it as 'weather'.",
  "Escort duty: a Meridian auditor walks through Bankside market and doesn't touch anything.",
  "You stop a fight outside a Guild hall. Both men buy you a brew afterwards.",
];

export const LOCATIONS: Location[] = [
  {
    id: "bunk",
    name: "Capsule 7-114, Lower Marsh Stacks",
    short: "Your capsule",
    desc: [
      "Two metres by one and a half. A bed, a shelf, a hook for your coat. The window shows the stack opposite, and rain.",
      "The capsule hums with other people's lives: through the wall, someone is watching a quiz show.",
      "Neon from an advert across the gap paints the ceiling cyan, then pink, then cyan.",
      "The stack is never quiet. Footsteps on the gantry. A baby. The rain on the plastic roof.",
    ],
    map: { x: 14, y: 73 },
    hue: 220,
    shown: (s) => !s.flags["housing_flat"],
    actions: [
      {
        id: "move",
        label: "Sign the lease for the flat on Roupell Street",
        hint: `Deposit ₥${FLAT_DEPOSIT}, then ₥${FLAT_RENT} a week. Better sleep.`,
        cost: FLAT_DEPOSIT,
        when: (s) => !!s.flags["flat_offer"] && !s.flags["housing_flat"],
        run: (s) => {
          s.flags["housing_flat"] = true;
          s.location = "flat";
          return "You pack everything you own into one bag. It doesn't take long.";
        },
      },
      {
        id: "sleep",
        label: "Sleep until morning",
        phases: LATE,
        when: (s) => !s.flags["housing_flat"],
        run: (s) => {
          sleep(s);
        },
      },
      {
        id: "rest",
        label: "Rest for a while",
        hint: "Recover a little. Takes one phase.",
        time: 1,
        when: (s) => !s.flags["housing_flat"],
        run: (s) => {
          changeNeed(s, "fatigue", 14);
          changeBaseline(s, 2);
          return "You lie on the bed and listen to the rain.";
        },
      },
      {
        id: "item",
        label: "Hold your keepsake",
        hint: "Steadies your Baseline. Once a day.",
        daily: true,
        when: (s) => !s.flags["housing_flat"],
        scene: "keepsake",
      },
    ],
    people: [],
  },
  {
    id: "flat",
    name: "Flat 3, Roupell Street",
    short: "Your flat",
    desc: [
      "A real flat in an old terrace: one room, a kitchenette, a window that opens. Morning light, almost. The radiator knocks like a visitor.",
      "Rain on a proper roof. Somebody downstairs is practising the trumpet, badly, and you find you don't mind.",
      "The lamp makes the room warm. For the first time in a long time, the door locks from the inside and it feels like yours.",
      "Quiet. The street outside is old brick and wet cobbles. You can hear the river if you open the window.",
    ],
    map: { x: 14, y: 73 },
    hue: 30,
    shown: (s) => !!s.flags["housing_flat"],
    actions: [
      {
        id: "sleep",
        label: "Sleep until morning",
        hint: "A real bed. Better rest.",
        phases: LATE,
        run: (s) => {
          sleep(s);
        },
      },
      {
        id: "rest",
        label: "Rest for a while",
        time: 1,
        run: (s) => {
          changeNeed(s, "fatigue", 18);
          changeBaseline(s, 3);
          return "You sit by the window and watch the rain run down the old glass.";
        },
      },
      {
        id: "cook",
        label: "Cook a proper meal",
        hint: "Cheaper than the market.",
        cost: 8,
        time: 1,
        run: (s) => {
          changeNeed(s, "hunger", 50);
          changeBaseline(s, 2);
          return "Synth rice, two real eggs, the last of the spring onions. It's the best thing you've eaten in weeks.";
        },
      },
      {
        id: "item",
        label: "Hold your keepsake",
        hint: "Steadies your Baseline. Once a day.",
        daily: true,
        scene: "keepsake",
      },
    ],
    people: [],
  },
  {
    id: "station",
    name: "Lambeth Station",
    short: "Lambeth Station",
    desc: [
      "A Victorian police station gutted and refitted by Meridian. Wet coats on hooks, cyan terminals, the smell of burnt brew.",
      "The afternoon shift drags. Phones buzz. Someone's filing a complaint about a complaint.",
      "The evening crew trickles in. The lights are dimmed to save Meridian money.",
      "A skeleton night shift. The holding cells are full and quiet.",
    ],
    map: { x: 31, y: 46 },
    hue: 200,
    actions: [
      {
        id: "shift",
        label: "Work a shift",
        hint: "Pay by rank, +Merit. Tiring.",
        time: 1,
        phases: DAY,
        when: (s) => !s.pendingScenes.includes("intro"),
        run: (s) => {
          const pay = wage(s);
          changeMoney(s, pay);
          addMerit(s, 1);
          changeNeed(s, "fatigue", -12);
          changeNeed(s, "hunger", -4);
          changeRep(s, "met", 1);
          const t = SHIFT_TEXTS[Math.floor(Math.random() * SHIFT_TEXTS.length)];
          return `${t} (+₥${pay}, +1 Merit)`;
        },
      },
      {
        id: "duty",
        label: "Take a job from the duty board",
        hint: "A patrol job. Pay, Merit and trouble.",
        when: (s) => !!s.flags["case_active"] && jobsToday(s) < JOBS_PER_DAY && availableJobs(s).length > 0,
        scene: (s) => takeJob(s),
      },
      {
        id: "canteen",
        label: "Protein loaf from the canteen",
        hint: "Cheap and grey.",
        cost: 6,
        run: (s) => {
          changeNeed(s, "hunger", 30);
          return "It tastes of nothing. That's the best thing about it.";
        },
      },
      {
        id: "casefile",
        label: "Review the case file: M4-7731",
        when: (s) => !!s.flags["case_active"] && !s.flags["case_resolved"],
        scene: "station_casefile",
      },
      {
        id: "report",
        label: "Report to the Chief Inspector",
        phases: DAY,
        when: (s) => !!s.flags["case_resolved"] && !s.flags["case_reported"],
        scene: "station_report",
      },
    ],
    people: [
      { id: "okafor", scene: "okafor_talk", phases: DAY },
      { id: "varley", scene: "varley_talk", phases: DAY },
      { id: "pryce", scene: "pryce_talk", phases: [0, 1, 2] },
    ],
  },
  {
    id: "market",
    name: "The Arches Market",
    short: "Arches Market",
    desc: [
      "Under the old Waterloo railway arches: steam, lanterns, shouting. Everything is for sale, most of it second-hand.",
      "The market is at its loudest. Filter masks hang like bats from a stall roof.",
      "Lanterns come on under the arches. The food stalls fill up with tired people.",
      "Most stalls are shuttered. A few lanterns still burn. Someone is sleeping under a tarp.",
    ],
    map: { x: 66, y: 70 },
    hue: 30,
    actions: [
      {
        id: "noodles",
        label: "A bowl of noodles",
        cost: 12,
        phases: [0, 1, 2],
        run: (s) => {
          changeNeed(s, "hunger", 45);
          changeBaseline(s, 1);
          return "Hot broth, real spring onion. You eat standing up, out of the rain.";
        },
      },
      {
        id: "tea",
        label: "A cup of real tea",
        hint: "Expensive. A small luxury.",
        cost: 30,
        daily: true,
        phases: [0, 1, 2],
        run: (s) => {
          changeBaseline(s, 8);
          return "Real leaves, real milk powder. For a minute you are somewhere else.";
        },
      },
      {
        id: "mask",
        label: "Buy a filter mask",
        hint: "Protects your lungs.",
        cost: 45,
        phases: [0, 1, 2],
        when: (s) => !s.player.hasMask,
        run: (s) => {
          s.player.hasMask = true;
          return "Second-hand, cloth over a carbon filter. It smells of someone else.";
        },
      },
    ],
    people: [{ id: "bisi", scene: "bisi_talk", phases: [0, 1, 2] }],
  },
  {
    id: "clinic",
    name: "The Night Clinic",
    short: "Night Clinic",
    desc: [
      "A shutter over a brick arch. A handwritten sign: OPEN AT DUSK. NO QUESTIONS.",
      "The shutter is down. Through a gap you see beds and folded curtains.",
      "Inside the arch: curtained beds, a warm lamp, old and new machines side by side. It smells of antiseptic and rain.",
      "The clinic is full. A man with a bandaged hand sleeps in a chair. The kettle is always on.",
    ],
    map: { x: 80, y: 44 },
    hue: 180,
    actions: [
      {
        id: "treat",
        label: "Get treated",
        hint: "Restores health.",
        cost: 25,
        phases: LATE,
        run: (s) => {
          changeNeed(s, "health", 35);
          changeNeed(s, "lungs", 15);
          return "Wren cleans, stitches and listens to your chest without saying much.";
        },
      },
    ],
    people: [{ id: "wren", scene: "wren_talk", phases: LATE }],
  },
  {
    id: "pub",
    name: "The Drowned Duck",
    short: "The Drowned Duck",
    desc: [
      "A pub since 1832. The ground floor has been under water since 2054; you enter by the first-floor window. Closed till noon.",
      "Dark wood, brass, amber light. A holographic football match flickers above the bar. The flooded floor below glints through a hole in the boards.",
      "The Duck is full: dockers, cops, a few masked faces in the corner. Everyone pretends not to listen to everyone.",
      "Last orders came and went. The die-hards stay. Dougie wipes the same glass for the tenth time.",
    ],
    map: { x: 47, y: 25 },
    hue: 35,
    actions: [
      {
        id: "pint",
        label: "A pint of synth-bitter",
        cost: 9,
        phases: [1, 2, 3],
        run: (s) => {
          changeBaseline(s, 4);
          changeNeed(s, "fatigue", -3);
          return "It tastes almost like beer. Almost is enough tonight.";
        },
      },
    ],
    people: [
      { id: "dougie", scene: "dougie_talk", phases: [1, 2, 3] },
      { id: "varley", scene: "varley_pub", phases: [2] },
    ],
  },
  {
    id: "steps",
    name: "The River Steps",
    short: "River Steps",
    desc: [
      "Wide stone steps going down into the Thames. Across the black water, the Meridian Needle rises into the cloud.",
      "Boats come and go: water taxis, a Meridian patrol launch, a raft of plastic crates.",
      "The holograms across the river come on: a calm giant face looking down on the city.",
      "Night on the river. Lanterns on the water. The Needle's cyan lines pulse slowly, like breathing.",
    ],
    map: { x: 18, y: 19 },
    hue: 210,
    actions: [
      {
        id: "watch",
        label: "Watch the river",
        hint: "Steadies your Baseline. Once a day.",
        daily: true,
        time: 1,
        run: (s) => {
          changeBaseline(s, 4);
          return "The tide comes in. The tide goes out. The city stays where it is.";
        },
      },
      {
        id: "wait_boat",
        label: "Wait in the dark for the Tide boat",
        phases: [3],
        when: (s) => s.evidence.includes("boat") && !!s.flags["case_active"] && !s.flags["case_resolved"],
        scene: "steps_confront",
      },
    ],
    people: [],
  },
];

export const locationById = (id: string) => LOCATIONS.find((l) => l.id === id) ?? LOCATIONS[0];

export const shownLocations = (s: GameState) => LOCATIONS.filter((l) => !l.shown || l.shown(s));

/** Where you live now. */
export const homeId = (s: GameState) => (s.flags["housing_flat"] ? "flat" : "bunk");

export function availableActions(s: GameState, loc: Location) {
  return loc.actions.filter(
    (a) => (!a.phases || a.phases.includes(s.phase)) && (!a.when || a.when(s)) && !(a.daily && s.daily[`${loc.id}.${a.id}`]),
  );
}

export function peopleHere(s: GameState, loc: Location) {
  return loc.people.filter((p) => (!p.phases || p.phases.includes(s.phase)) && (!p.when || p.when(s)));
}

/** Runs an action. Returns the ink scene to play, if any. */
export function doAction(s: GameState, loc: Location, a: Action): { ok: boolean; scene?: string } {
  if (a.cost) {
    const c = price(s, a.cost);
    if (!changeMoney(s, -c)) {
      log(s, `You can't afford that (₥${c}).`, "bad");
      return { ok: false };
    }
  }
  if (a.daily) s.daily[`${loc.id}.${a.id}`] = true;
  const text = a.run?.(s);
  if (text) log(s, text);
  if (a.time) passTime(s, a.time);
  const scene = typeof a.scene === "function" ? a.scene(s) : a.scene;
  return { ok: true, scene };
}
