// Character creation.
import { useState } from "react";
import { ATTRIBUTES, BACKGROUNDS, DIFFICULTY, ITEMS } from "../content/world";
import type { NewGameOptions } from "../engine/game";
import type { Attribute, Difficulty } from "../engine/types";
import { Portrait } from "./Art";

const BASE = 2;
const POINTS = 3;
const MAX = 4;

export function Create({ onStart, onBack }: { onStart: (o: NewGameOptions) => void; onBack: () => void }) {
  const [name, setName] = useState("");
  const [pronouns, setPronouns] = useState("they/them");
  const [portrait, setPortrait] = useState(0);
  const [background, setBackground] = useState(BACKGROUNDS[0].id);
  const [item, setItem] = useState(ITEMS[0].id);
  const [attrs, setAttrs] = useState<Record<Attribute, number>>({ grit: BASE, nerve: BASE, wits: BASE, silver: BASE, edge: BASE });
  const [difficulty, setDifficulty] = useState<Difficulty>("downpour");
  const [permadeath, setPermadeath] = useState(false);

  const spent = Object.values(attrs).reduce((a, b) => a + b, 0) - BASE * 5;
  const left = POINTS - spent;
  const bg = BACKGROUNDS.find((b) => b.id === background)!;

  const bump = (a: Attribute, d: number) => {
    const v = attrs[a] + d;
    if (v < 1 || v > MAX || (d > 0 && left <= 0)) return;
    setAttrs({ ...attrs, [a]: v });
  };

  return (
    <div className="create">
      <header className="create-head">
        <button className="link" onClick={onBack}>
          ← Back
        </button>
        <h1>Lambeth Station · Personnel File</h1>
        <p className="muted">New intake, November 2081. Fill in the form. Meridian thanks you for your accuracy.</p>
      </header>

      <section className="panel">
        <h2>Identity</h2>
        <div className="row wrap">
          <label className="field">
            <span>Name</span>
            <input value={name} maxLength={24} placeholder="e.g. Ash Kerrigan" onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>Pronouns</span>
            <select value={pronouns} onChange={(e) => setPronouns(e.target.value)}>
              <option>they/them</option>
              <option>she/her</option>
              <option>he/him</option>
            </select>
          </label>
        </div>
        <div className="portrait-pick">
          {Array.from({ length: 8 }, (_, i) => (
            <button key={i} className={"pick" + (portrait === i ? " on" : "")} onClick={() => setPortrait(i)} aria-label={`Portrait ${i + 1}`}>
              <Portrait id="you" playerPortrait={i} size={88} />
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Background</h2>
        <p className="muted small">What you remember of your life before. Gives +1 to one attribute.</p>
        <div className="cards">
          {BACKGROUNDS.map((b) => (
            <button key={b.id} className={"card" + (background === b.id ? " on" : "")} onClick={() => setBackground(b.id)}>
              <strong>{b.name}</strong>
              <span>{b.desc}</span>
              <em>+1 {Object.keys(b.bonus).map((k) => ATTRIBUTES[k as Attribute].name).join(", ")}</em>
            </button>
          ))}
        </div>
        <p className="memory">“{bg.memory}”</p>
      </section>

      <section className="panel">
        <h2>Attributes</h2>
        <p className="muted small">
          Points left: <strong className={left ? "amber" : ""}>{left}</strong>
        </p>
        <div className="attrs">
          {(Object.keys(ATTRIBUTES) as Attribute[]).map((a) => {
            const bonus = bg.bonus[a] ?? 0;
            return (
              <div key={a} className="attr">
                <div>
                  <strong>{ATTRIBUTES[a].name}</strong>
                  <span className="muted small">{ATTRIBUTES[a].desc}</span>
                </div>
                <div className="stepper">
                  <button onClick={() => bump(a, -1)} aria-label={`Lower ${a}`}>−</button>
                  <span className="pips">
                    {Array.from({ length: 5 }, (_, i) => (
                      <i key={i} className={i < attrs[a] ? "pip on" : i < attrs[a] + bonus ? "pip bonus" : "pip"} />
                    ))}
                  </span>
                  <button onClick={() => bump(a, 1)} aria-label={`Raise ${a}`}>+</button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="panel">
        <h2>Keepsake</h2>
        <p className="muted small">The one personal thing you own. It matters more than you think.</p>
        <div className="cards">
          {ITEMS.map((it) => (
            <button key={it.id} className={"card" + (item === it.id ? " on" : "")} onClick={() => setItem(it.id)}>
              <strong>{it.name}</strong>
              <span>{it.desc}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Difficulty</h2>
        <div className="cards three">
          {(Object.keys(DIFFICULTY) as Difficulty[]).map((d) => (
            <button key={d} className={"card" + (difficulty === d ? " on" : "")} onClick={() => setDifficulty(d)}>
              <strong>{DIFFICULTY[d].name}</strong>
              <span>{DIFFICULTY[d].desc}</span>
            </button>
          ))}
        </div>
        <label className="check">
          <input type="checkbox" checked={permadeath} onChange={(e) => setPermadeath(e.target.checked)} />
          Permadeath: if you die, the game is over.
        </label>
      </section>

      <div className="create-foot">
        <button
          className="primary big"
          disabled={left !== 0}
          onClick={() => onStart({ name, pronouns, portrait, background, item, attrs, difficulty, permadeath })}
        >
          {left !== 0 ? `Spend ${left} more point${left === 1 ? "" : "s"}` : "Sign the form"}
        </button>
      </div>
    </div>
  );
}
