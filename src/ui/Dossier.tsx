// The Dossier: approved concept sheets, unlocked as you play.
import { useEffect, useState } from "react";
import type { GameState } from "../engine/types";

const base = import.meta.env.BASE_URL + "assets/sheets/";

interface Entry {
  id: string;
  title: string;
  caption: string;
  unlocked: (s: GameState) => boolean;
  lockedHint: string;
}

export const DOSSIER: Entry[] = [
  {
    id: "sheet_police_patrol",
    title: "Met-Meridian Constabulary: Patrol",
    caption: "Issue greatcoat, custodian helmet, empathy kit. Your uniform. Meridian owns the coat; you own the rain.",
    unlocked: () => true,
    lockedHint: "",
  },
  {
    id: "sheet_london",
    title: "London 2081",
    caption: "The river divides the city. The Needle stands above it. Old brick below, Meridian glass above.",
    unlocked: () => true,
    lockedHint: "",
  },
  {
    id: "sheet_police_tactical",
    title: "Met-Meridian Constabulary: Tactical Unit",
    caption: "Paid for by Meridian, deployed for raids, riots and Labour Card sweeps. Nobody on the street can tell what is under the visor.",
    unlocked: (s) => Object.keys(s.jobs ?? {}).length > 0,
    lockedHint: "Take a job from the duty board to unlock.",
  },
  {
    id: "sheet_needle",
    title: "The Meridian Needle",
    caption: "Twelve hundred metres of smoked glass, with St Paul's kept inside like a jewel in a case. Every hour, accounted for.",
    unlocked: (s) => !!s.flags["case_resolved"],
    lockedHint: "Close your first case to unlock.",
  },
];

export function Dossier({ s, onClose }: { s: GameState; onClose: () => void }) {
  const [open, setOpen] = useState<Entry | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") (open ? setOpen(null) : onClose());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const count = DOSSIER.filter((d) => d.unlocked(s)).length;

  return (
    <div className="dossier-backdrop" role="dialog" aria-modal="true" aria-label="Dossier">
      <div className="dossier">
        <header className="dossier-head">
          <div>
            <h2>Dossier</h2>
            <span className="small muted">
              {count} / {DOSSIER.length} files
            </span>
          </div>
          <button className="link" onClick={onClose}>
            Close ✕
          </button>
        </header>
        <div className="dossier-grid">
          {DOSSIER.map((d) => {
            const ok = d.unlocked(s);
            return (
              <button key={d.id} className={"dossier-card" + (ok ? "" : " locked")} disabled={!ok} onClick={() => setOpen(d)}>
                <div className="dossier-thumb">
                  {ok ? <img src={`${base}${d.id}_thumb.jpg`} alt="" loading="lazy" /> : <span>CLASSIFIED</span>}
                </div>
                <strong>{ok ? d.title : "Classified file"}</strong>
                <span className="small muted">{ok ? d.caption : d.lockedHint}</span>
              </button>
            );
          })}
        </div>
      </div>
      {open && (
        <div className="dossier-viewer" onClick={() => setOpen(null)}>
          <div className="dossier-viewer-bar" onClick={(e) => e.stopPropagation()}>
            <strong>{open.title}</strong>
            <button className="link" onClick={() => setOpen(null)}>
              Close ✕
            </button>
          </div>
          <div className="dossier-viewer-img" onClick={(e) => e.stopPropagation()}>
            <img src={`${base}${open.id}.jpg`} alt={open.title} />
          </div>
          <p className="small muted dossier-tip">Pinch or scroll to look closer.</p>
        </div>
      )}
    </div>
  );
}
