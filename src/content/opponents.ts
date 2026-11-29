// People you can end up in a Standoff with.
export interface Opponent {
  id: string;
  /** Key in CHARACTERS, for the portrait. */
  character: string;
  name: string;
  weapon: "fists" | "knife" | "gun";
  /** How many solid hits before they go down (a shot counts as two). */
  hits: number;
  /** 0..100. Talk or threats bring it to zero. */
  resolve: number;
  /** 1..5. How dangerous they are. */
  attack: number;
  /** Added to the difficulty of talking / threatening. */
  talkMod: number;
  threatMod: number;
}

export const OPPONENTS: Record<string, Opponent> = {
  mugger: {
    id: "mugger",
    character: "mugger",
    name: "The man with the knife",
    weapon: "knife",
    hits: 2,
    resolve: 60,
    attack: 3,
    talkMod: 0,
    threatMod: -1,
  },
  tide_heavy: {
    id: "tide_heavy",
    character: "heavy",
    name: "The Tide heavy",
    weapon: "knife",
    hits: 3,
    resolve: 75,
    attack: 3,
    talkMod: 0,
    threatMod: 1,
  },
  doyle: {
    id: "doyle",
    character: "doyle",
    name: "Harry Doyle",
    weapon: "fists",
    hits: 3,
    resolve: 80,
    attack: 2,
    talkMod: -1,
    threatMod: 1,
  },
};
