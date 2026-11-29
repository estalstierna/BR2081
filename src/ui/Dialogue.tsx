// The dialogue overlay: transcript, portraits, choices and the empathy monitor.
import { useEffect, useRef } from "react";
import { CHARACTERS, SKILLS } from "../content/world";
import type { Game } from "../engine/controller";
import { checkChance } from "../engine/game";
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
      if (n >= 1 && n <= dl.choices.length) game.choose(dl.choices[n - 1].index);
      else if ((e.key === "Enter" || e.key === " ") && dl.done) {
        e.preventDefault();
        game.closeDialogue();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [game]);

  const lastSpeaker = [...d.lines].reverse().find((l) => l.speaker && l.speaker !== "you")?.speaker;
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
        </div>
      </div>
    </div>
  );
}

function LineView({ line, playerPortrait }: { line: Line; playerPortrait: number }) {
  if (line.note) return <p className="line note">{line.text}</p>;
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
