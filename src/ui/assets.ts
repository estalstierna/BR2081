// Image files. Put images in public/assets/ with these names and the game
// uses them automatically. Missing images get a drawn placeholder.

const base = import.meta.env.BASE_URL + "assets/";

export const BACKGROUND_FILES: Record<string, string> = {
  bunk: "bg_capsule_bunk.png",
  station: "bg_lambeth_station.png",
  market: "bg_arches_market.png",
  clinic: "bg_night_clinic.png",
  pub: "bg_drowned_duck_pub.png",
  steps: "bg_river_steps.png",
};

export const PORTRAIT_FILES: Record<string, string> = {
  okafor: "por_okafor_lyle.png",
  varley: "por_varley.png",
  wren: "por_wren.png",
  pryce: "por_pryce.png",
  bisi: "por_bisi.png",
  moll: "por_moll.png",
  cutter: "por_cutter.png",
  dougie: "por_dougie.png",
  crane: "por_crane.png",
};

export const bgUrl = (loc: string) => (BACKGROUND_FILES[loc] ? base + BACKGROUND_FILES[loc] : null);
export const portraitUrl = (id: string) => (PORTRAIT_FILES[id] ? base + PORTRAIT_FILES[id] : null);
export const playerPortraitUrl = (n: number) => base + `por_player_${String(n + 1).padStart(2, "0")}.png`;
export const masterUrl = base + "master.png";
export const mapUrl = base + "map_bankside.png";
