// The main game screen.
import { useState } from "react";
import { availableActions, peopleHere, shownLocations } from "../content/locations";
import { ATTRIBUTES, CHARACTERS, DIFFICULTY, FACTIONS, PHASES, RANK_MERIT, RANKS, SKILLS } from "../content/world";
import { CASE_DEADLINE_DAY, price, rent, repWord, skillLevel, wage, weekday } from "../engine/game";
import type { Game } from "../engine/controller";
import type { Attribute, FactionId, GameState, Need, Skill } from "../engine/types";
import { Img, Portrait, SceneArt } from "./Art";
import { mapUrl } from "./assets";
import { DialogueView } from "./Dialogue";
import { Dossier } from "./Dossier";

const NEED_LABEL: Record<Need, string> = { health: "Health", hunger: "Food", fatigue: "Rest", lungs: "Lungs" };

function Bar({ label, value, warn = 25 }: { label: string; value: number; warn?: number }) {
  return (
    <div className={"bar" + (value <= warn ? " low" : "")}>
      <span>{label}</span>
      <div className="track">
        <i style={{ width: `${value}%` }} />
      </div>
      <b>{Math.round(value)}</b>
    </div>
  );
}

const EVIDENCE: Record<string, string> = {
  casefile: "Case file 81-1107: M4-7731 \"Moll\", runaway Steward from the Harrow household. Last ping at the Arches Market.",
  harrow_note: "Deleted note: \"Unit showing memory instability. Asks about a birthday. Recommend recall.\"",
  burn_gel: "Auntie Bisi: a polite young woman with a covered cheek asked for burn gel. Sent to the night clinic.",
  burned_serial: "Wren: Moll tried to burn off her serial number.",
  boat: "The Tide runs boats east from the River Steps after midnight. Wait there at Night.",
};

function CasePanel({ s }: { s: GameState }) {
  if (!s.flags.case_active) return <p className="muted">No open cases.</p>;
  const daysLeft = CASE_DEADLINE_DAY - s.day;
  return (
    <div className="case">
      <h3>The Runaway Steward</h3>
      <p className="small">
        {s.flags.case_reported
          ? "Closed and reported."
          : s.flags.case_resolved
            ? "Resolved. Report to the Chief Inspector at Lambeth Station (morning or afternoon)."
            : daysLeft > 0
              ? `Find Moll before the end of Friday. ${daysLeft} day${daysLeft === 1 ? "" : "s"} after today.`
              : "Last day. Find her tonight, or the Tallymen will."}
      </p>
      <ul className="evidence">
        {s.evidence.map((e) => (
          <li key={e}>{EVIDENCE[e] ?? e}</li>
        ))}
      </ul>
    </div>
  );
}

function StatusPanel({ s }: { s: GameState }) {
  const p = s.player;
  const nextMerit = RANK_MERIT[p.rank + 1];
  const skills = (Object.keys(SKILLS) as Skill[]).filter((k) => skillLevel(s, k) > 0);
  return (
    <div>
      <div className="row">
        <Portrait id="you" playerPortrait={p.portrait} size={56} />
        <div>
          <strong>{p.name}</strong>
          <div className="small muted">
            {RANKS[p.rank]} · {p.pronouns}
          </div>
          <div className="small">
            Pay ₥{wage(s)} a shift · Merit {p.merit}
            {nextMerit !== undefined && <span className="muted"> / {nextMerit} for promotion</span>}
          </div>
        </div>
      </div>
      <div className="bars">
        {(Object.keys(NEED_LABEL) as Need[]).map((n) => (
          <Bar key={n} label={NEED_LABEL[n]} value={p.needs[n]} />
        ))}
        <Bar label="Baseline" value={p.baseline} warn={40} />
      </div>
      <div className="attr-list">
        {(Object.keys(ATTRIBUTES) as Attribute[]).map((a) => (
          <span key={a}>
            {ATTRIBUTES[a].name} <b>{p.attrs[a]}</b>
          </span>
        ))}
      </div>
      {skills.length > 0 && (
        <p className="small muted">
          Trained: {skills.map((k) => `${SKILLS[k].name} +${skillLevel(s, k)}`).join(", ")}
        </p>
      )}
      <p className="small muted">
        {p.hasMask ? "Wearing a filter mask." : "No filter mask: the air is hurting your lungs."} Rent ₥{rent(s)} every Monday.
      </p>
    </div>
  );
}

function StandingPanel({ s }: { s: GameState }) {
  const known = (Object.keys(FACTIONS) as FactionId[]).filter((f) => f !== "restoration" && f !== "assembly");
  const people = Object.keys(s.rel).filter((k) => CHARACTERS[k] && (s.rel[k] !== 0 || k === "varley"));
  return (
    <div>
      <h3>Factions</h3>
      {known.map((f) => (
        <div key={f} className="rep">
          <span>{FACTIONS[f].name}</span>
          <b className={s.rep[f] < -9 ? "red" : s.rep[f] > 9 ? "cyan" : ""}>{repWord(s.rep[f])}</b>
        </div>
      ))}
      <h3>People</h3>
      {people.map((k) => (
        <div key={k} className="rep">
          <span>{CHARACTERS[k].name}</span>
          <b className={s.rel[k] < -9 ? "red" : s.rel[k] > 19 ? "cyan" : ""}>{relWord(s.rel[k])}</b>
        </div>
      ))}
    </div>
  );
}

const relWord = (v: number) =>
  v <= -40 ? "Enemy" : v <= -10 ? "Cold" : v < 10 ? "Acquaintance" : v < 25 ? "Friendly" : v < 50 ? "Close" : "Devoted";

function LogPanel({ s }: { s: GameState }) {
  return (
    <ul className="log">
      {s.log.slice(0, 60).map((l, i) => (
        <li key={i} className={l.kind}>
          <span className="muted small">
            D{l.day} {PHASES[l.phase].slice(0, 3)}
          </span>{" "}
          {l.text}
        </li>
      ))}
    </ul>
  );
}

function MapFallback({ s }: { s: GameState }) {
  const LOCATIONS = shownLocations(s);
  // Drawn map, used until map_bankside.jpg exists.
  return (
    <svg viewBox="0 0 100 100" className="map-svg" aria-hidden="true">
      <path d="M-5 9 C 20 15, 45 5, 60 15 S 90 11, 105 24 L 105 -5 L -5 -5 Z" fill="var(--water)" />
      <path d="M-5 9 C 20 15, 45 5, 60 15 S 90 11, 105 24" fill="none" stroke="var(--cyan-dim)" strokeWidth="0.4" />
      {LOCATIONS.map((a, i) =>
        LOCATIONS.slice(i + 1).map((b) => (
          <line key={a.id + b.id} x1={a.map.x} y1={a.map.y} x2={b.map.x} y2={b.map.y} stroke="var(--line)" strokeWidth="0.25" />
        )),
      )}
    </svg>
  );
}

function DistrictMap({ game, onTravel }: { game: Game; onTravel?: () => void }) {
  const s = game.state;
  return (
    <div className="map" aria-label="Map of Bankside">
      <Img src={mapUrl} alt="" className="map-img" fallback={<MapFallback s={s} />} />
      {shownLocations(s).map((l) => (
        <button
          key={l.id}
          className={"map-node" + (l.id === s.location ? " here" : "")}
          style={{ left: `${l.map.x}%`, top: `${l.map.y}%` }}
          onClick={() => {
            game.travel(l.id);
            onTravel?.();
          }}
        >
          <i />
          <span>{l.short}</span>
        </button>
      ))}
    </div>
  );
}

type Tab = "status" | "case" | "standing" | "log";
/** On phones the screen is split into these views, chosen in the bottom bar. */
type MobileView = "here" | "map" | "status" | "case" | "log";

const MOBILE_NAV: { id: MobileView; label: string; icon: string }[] = [
  { id: "here", label: "Here", icon: "◉" },
  { id: "map", label: "Map", icon: "⌖" },
  { id: "status", label: "You", icon: "☰" },
  { id: "case", label: "Case", icon: "✦" },
  { id: "log", label: "Log", icon: "≡" },
];

export function GameView({ game, onMenu }: { game: Game; onMenu: () => void }) {
  const [tab, setTab] = useState<Tab>("status");
  const [mview, setMview] = useState<MobileView>("here");
  const [dossier, setDossier] = useState(false);
  const showMobile = (v: MobileView) => {
    setMview(v);
    if (v === "status" || v === "case" || v === "log") setTab(v);
    window.scrollTo({ top: 0 });
  };
  const [saved, setSaved] = useState("");
  const s = game.state;
  const loc = game.location;
  const actions = availableActions(s, loc);
  const people = peopleHere(s, loc);
  const desc = loc.desc[Math.min(s.phase, loc.desc.length - 1)];

  const save = () => {
    setSaved(game.saveTo("slot1") ? "Saved." : "Could not save in this browser.");
    setTimeout(() => setSaved(""), 2000);
  };

  return (
    <div className={`game phase-${s.phase} m-${mview}`}>
      <header className="topbar">
        <div className="brand">GREY MERIDIAN</div>
        <div className="clock">
          <b>{weekday(s.day)}</b>
          <span className="muted hide-m"> · Day {s.day}</span>
          <span className="muted"> · </span>
          <span className="amber">{PHASES[s.phase]}</span>
          <span className="muted hide-m"> · Rain</span>
        </div>
        <div className="money">
          ₥<b>{s.player.money}</b>
          <span className="muted small hide-m"> debt ₥{s.player.debt}</span>
        </div>
        <div className="menu-buttons">
          <button className="link" onClick={() => setDossier(true)}>
            Dossier
          </button>
          <button className="link" onClick={save}>
            Save
          </button>
          <button className="link" onClick={onMenu}>
            Menu
          </button>
          {saved && <span className="small cyan">{saved}</span>}
        </div>
      </header>

      <main className="layout">
        <section className="scene m-view-here">
          <div className="scene-frame">
            <SceneArt loc={loc.id} hue={loc.hue} title={loc.name} />
            <div className="scene-title">
              <h1>{loc.name}</h1>
              <span>Bankside · {DIFFICULTY[s.difficulty].name}</span>
            </div>
          </div>
          <p className="desc">{desc}</p>

          {people.length > 0 && (
            <div className="people">
              {people.map((p) => (
                <button key={p.id} className="person" onClick={() => game.talk(p.id)}>
                  <Portrait id={p.id} size={48} />
                  <span>
                    <strong>{CHARACTERS[p.id].name}</strong>
                    <em>{CHARACTERS[p.id].title}</em>
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="actions">
            {actions.map((a) => (
              <button key={a.id} className="action" onClick={() => game.doAction(a.id)}>
                <span>{a.label}</span>
                <span className="meta">
                  {[a.cost ? `₥${price(s, a.cost)}` : "", a.time ? `${a.time} phase` : ""].filter(Boolean).join(" · ")}
                  {a.hint ? <em> {a.hint}</em> : null}
                </span>
              </button>
            ))}
            {actions.length === 0 && people.length === 0 && <p className="muted">Nothing to do here right now. Try another time of day.</p>}
          </div>
        </section>

        <aside className="side">
          <div className="m-view-map">
            <DistrictMap game={game} onTravel={() => showMobile("here")} />
            <p className="small muted m-only map-hint">Tap a place to go there. Travel inside Bankside takes no time.</p>
          </div>
          <nav className="tabs hide-m">
            {(["status", "case", "standing", "log"] as Tab[]).map((t) => (
              <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>
                {t === "status" ? "You" : t === "case" ? "Case" : t === "standing" ? "Standing" : "Log"}
              </button>
            ))}
          </nav>
          <div className="tab-body m-view-info">
            {tab === "status" && (
              <>
                <StatusPanel s={s} />
                <div className="m-only">
                  <StandingPanel s={s} />
                </div>
              </>
            )}
            {tab === "case" && <CasePanel s={s} />}
            {tab === "standing" && <StandingPanel s={s} />}
            {tab === "log" && <LogPanel s={s} />}
          </div>
        </aside>
      </main>

      <nav className="bottom-nav" aria-label="Views">
        {MOBILE_NAV.map((n) => (
          <button key={n.id} className={mview === n.id ? "on" : ""} onClick={() => showMobile(n.id)}>
            <i aria-hidden="true">{n.icon}</i>
            <span>{n.label}</span>
          </button>
        ))}
      </nav>

      {game.dialogue && <DialogueView game={game} />}
      {dossier && !game.dialogue && <Dossier s={s} onClose={() => setDossier(false)} />}
    </div>
  );
}
