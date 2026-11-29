// Image files. Put images in public/assets/ with these names and the game
// uses them automatically. Missing images get a drawn placeholder.

const base = import.meta.env.BASE_URL + "assets/";

export const BACKGROUND_FILES: Record<string, string> = {
  bunk: "bg_capsule_bunk.jpg",
  station: "bg_lambeth_station.jpg",
  market: "bg_arches_market.jpg",
  clinic: "bg_night_clinic.jpg",
  pub: "bg_drowned_duck_pub.jpg",
  steps: "bg_river_steps.jpg",
  flat: "bg_flat.jpg",
};

export const PORTRAIT_FILES: Record<string, string> = {
  okafor: "por_okafor_lyle.jpg",
  varley: "por_varley.jpg",
  wren: "por_wren.jpg",
  pryce: "por_pryce.jpg",
  bisi: "por_bisi.jpg",
  moll: "por_moll.jpg",
  cutter: "por_cutter.jpg",
  dougie: "por_dougie.jpg",
  crane: "por_crane.jpg",
  pip: "por_pip.jpg",
  ox: "por_ox.jpg",
  doyle: "por_doyle.jpg",
  kaur: "por_kaur.jpg",
  dev: "por_dev.jpg",
  sallow: "por_sallow.jpg",
  mugger: "por_mugger.jpg",
  heavy: "por_heavy.jpg",
};

export const bgUrl = (loc: string) => (BACKGROUND_FILES[loc] ? base + BACKGROUND_FILES[loc] : null);
export const portraitUrl = (id: string) => (PORTRAIT_FILES[id] ? base + PORTRAIT_FILES[id] : null);
export const playerPortraitUrl = (n: number) => base + `por_player_${String(n + 1).padStart(2, "0")}.jpg`;
export const masterUrl = base + "master.jpg";
export const mapUrl = base + "map_bankside.jpg";
