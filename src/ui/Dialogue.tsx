// The dialogue overlay: transcript, portraits, choices and the empathy monitor.
import { useEffect, useRef } from "react";
import { CHARACTERS, SKILLS } from "../content/world";
import type { Game } from "../engine/controller";
import { checkChance } from "../engine/game";
import { actionChance, enemyHitChance, standoffActions, type StandoffState } from "../engine/standoff";
import type { Line } from "../engine/story";
import { Portrait } from "./Art";
import { bgUrl } from "./assets";

function Monitor({ m }: { m: NonNullable<Line["monitor"]> }) {
  const bar = (label: string, v: number, max: number, unit = "") => (
    <div className="mon-row">
      <span>{label}</span>
      <div className="mon-bar">
        <i style={{ width: `${Math.min(100, (v / max) * 100)}%` }} />
      </div>
      <b>
        {v}
        {unit}
      </b>
    </div>
  );
  return (
    <div className="monitor" aria-label="Empathy monitor">
      <div className="mon-title">EMPATHY KIT · LIVE</div>
      {bar("PULSE", m.pulse, 160, " bpm")}
      {bar("PUPIL", m.pupil, 100, "%")}
      {bar("FLUSH", m.flush, 100, "%")}
    </div>
  );
}

function StandoffPanel({ game, st }: { game: Game; st: StandoffState }) {
  const s = game.state;
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  const woundsLeft = Math.max(0, st.oppHits);
  return (
    <div className="standoff">
      <div className="so-head">
        <span className="so-title">STANDOFF</span>
        <span className="muted small">
          Round {Math.min(st.round, st.maxRounds)} / {st.maxRounds}
        </span>
      </div>
      <div className="so-bars">
        <div className="so-bar">
          <span>Their resolve</span>
          <div className="track">
            <i style={{ width: `${Math.max(0, st.resolve)}%` }} />
          </div>
        </div>
        <div className="so-bar">
          <span>Their strength</span>
          <div className="track red">
            <i style={{ width: `${(woundsLeft / st.opp.hits) * 100}%` }} />
          </div>
        </div>
        <div className="so-bar">
          <span>Your health</span>
          <div className={"track" + (s.player.needs.health < 35 ? " red" : "")}>
            <i style={{ width: `${s.player.needs.health}%` }} />
          </div>
        </div>
      </div>
      <div className="so-status small">
        <span>Weapon: {st.opp.weapon}</span>
        {st.cover && <span className="cyan">In cover</span>}
        {st.aimed && <span className="cyan">Aimed</span>}
        {!st.outcome && <span className="muted">Chance they hit you: {pct(enemyHitChance(st))}</span>}
      </div>
      {st.outcome ? (
        <button className="choice end" onClick={() => game.finishStandoff()}>
          <span>Continue →</span>
        </button>
      ) : (
        <div className="so-actions">
          {standoffActions(st).map((a) => (
            <button key={a.id} className={"so-action" + (a.id === "shoot" ? " danger" : "")} onClick={() => game.standoffAct(a.id)}>
              <strong>{a.label}</strong>
              <span className="small muted">{a.hint}</span>
              {a.skill ? (
                <span className="check-tag">
                  {a.skill.toUpperCase()} {a.difficulty} · {pct(actionChance(s, a))}
                </span>
              ) : (
                <span className="check-tag">SURE</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function DialogueView({ game }: { game: Game }) {
  const d = game.dialogue!;
  const s = game.state;
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [d.lines.length, d.choices.length]);

  // Keys 1-9 pick a choice, Enter or Space continues.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const dl = game.dialogue;
      if (!dl) return;
      const n = Number(e.key);
      if (dl.standoff) {
        if (dl.standoff.outcome) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            game.finishStandoff();
          }
          return;
        }
        const acts = standoffActions(dl.standoff);
        if (n >= 1 && n <= acts.length) game.standoffAct(acts[n - 1].id);
        return;
      }
      if (n >= 1 && n <= dl.choices.length) game.choose(dl.choices[n - 1].index);
      else if ((e.key === "Enter" || e.key === " ") && dl.done) {
        e.preventDefault();
        game.closeDialogue();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [game]);

  const lastSpeaker = d.standoff
    ? d.standoff.opp.character
    : [...d.lines].reverse().find((l) => l.speaker && l.speaker !== "you")?.speaker;
  // The monitor shows while an interview is going on (a reading in the last few lines).
  const monitor = d.lines.slice(-8).reverse().find((l) => l.monitor)?.monitor;

  return (
    <div className="dialogue-backdrop" role="dialog" aria-modal="true">
      {bgUrl(s.location) && <div className="dialogue-bg" style={{ backgroundImage: `url(${bgUrl(s.location)})` }} aria-hidden="true" />}
      <div className="dialogue">
        <aside className="dialogue-side">
          {lastSpeaker ? (
            <>
              <Portrait id={lastSpeaker} size={140} />
              <div className="who">
                <strong>{CHARACTERS[lastSpeaker]?.name}</strong>
                <span>{CHARACTERS[lastSpeaker]?.title}</span>
              </div>
            </>
          ) : (
            <div className="who muted">Bankside</div>
          )}
          {monitor && <Monitor m={monitor} />}
        </aside>
        <div className="dialogue-main">
          <div className="transcript">
            {d.lines.map((l, i) => (
              <LineView key={i} line={l} playerPortrait={s.player.portrait} />
            ))}
            <div ref={endRef} />
          </div>
          {d.standoff ? (
            <div className="choices">
              <StandoffPanel game={game} st={d.standoff} />
            </div>
          ) : (
          <div className="choices">
            {d.choices.map((c, n) => {
              const chance = c.check ? Math.round(checkChance(s, c.check.skill, c.check.difficulty) * 100) : null;
              return (
                <button key={c.index} className="choice" onClick={() => game.choose(c.index)}>
                  <span className="num">{n + 1}</span>
                  <span className="choice-text">
                    {c.check && (
                      <span className="check-tag">
                        {SKILLS[c.check.skill].name.toUpperCase()} {c.check.difficulty} · {chance}%
                      </span>
                    )}
                    {c.text}
                  </span>
                </button>
              );
            })}
            {d.done && (
              <button className="choice end" onClick={() => game.closeDialogue()}>
                <span>Continue →</span>
              </button>
            )}
          </div>
          )}
        </div>
      </div>
    </div>
  );
}

function LineView({ line, playerPortrait }: { line: Line; playerPortrait: number }) {
  if (line.note) return <p className="line note">{line.text}</p>;
  if (line.combat) return <p className="line combat">{line.text}</p>;
  if (line.voice) {
    return (
      <p className="line voice">
        <b>{SKILLS[line.voice as keyof typeof SKILLS]?.name.toUpperCase() ?? line.voice.toUpperCase()}</b> {line.text}
      </p>
    );
  }
  if (line.speaker === "you") {
    return (
      <div className="line you">
        <Portrait id="you" playerPortrait={playerPortrait} size={28} />
        <p>{line.text}</p>
      </div>
    );
  }
  if (line.speaker) {
    return (
      <div className="line speech">
        <Portrait id={line.speaker} size={28} />
        <p>
          <b>{CHARACTERS[line.speaker]?.short ?? line.speaker}</b> {line.text}
        </p>
      </div>
    );
  }
  return <p className="line narration">{line.text}</p>;
}
