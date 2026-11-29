// Screens: title, character creation, game, game over.
import storyJson from "virtual:story";
import { useMemo, useState, useSyncExternalStore } from "react";
import { Game } from "../engine/controller";
import { newGame, type NewGameOptions } from "../engine/game";
import type { GameState } from "../engine/types";
import { Img } from "./Art";
import { masterUrl } from "./assets";
import { Create } from "./Create";
import { GameView } from "./GameView";

type Screen = "title" | "create" | "game";

function useGame(game: Game | null) {
  useSyncExternalStore(
    (fn) => {
      if (!game) return () => {};
      const unsubscribe = game.subscribe(fn);
      return () => {
        unsubscribe();
      };
    },
    () => game?.revision ?? 0,
  );
}

export function App() {
  const [screen, setScreen] = useState<Screen>("title");
  const [game, setGame] = useState<Game | null>(null);
  useGame(game);

  const start = (s: GameState) => {
    const g = new Game(s, storyJson);
    setGame(g);
    setScreen("game");
    g.runPending();
  };

  if (screen === "create") {
    return <Create onBack={() => setScreen("title")} onStart={(o: NewGameOptions) => start(newGame(o))} />;
  }
  if (screen === "game" && game) {
    if (game.state.gameOver) {
      return (
        <div className="title">
          <div className="title-card">
            <h1>{game.state.gameOver.title}</h1>
            <p>{game.state.gameOver.text}</p>
            <button className="primary" onClick={() => setScreen("title")}>
              Back to the title screen
            </button>
          </div>
        </div>
      );
    }
    return <GameView game={game} onMenu={() => setScreen("title")} />;
  }
  return <Title onNew={() => setScreen("create")} onLoad={start} />;
}

function Title({ onNew, onLoad }: { onNew: () => void; onLoad: (s: GameState) => void }) {
  const slots = useMemo(
    () => [
      { id: "auto", label: "Continue (autosave)", state: Game.readSlot("auto") },
      { id: "slot1", label: "Load saved game", state: Game.readSlot("slot1") },
    ],
    [],
  );
  return (
    <div className="title">
      <Img src={masterUrl} alt="" className="title-bg" fallback={<div className="title-bg fallback" />} />
      <div className="rain" aria-hidden="true" />
      <div className="title-card">
        <p className="kicker">London · November 2081</p>
        <h1 className="logo">GREY MERIDIAN</h1>
        <p className="tag">It has rained for nineteen days. You start with nothing.</p>
        <div className="title-buttons">
          {slots.map(
            (sl) =>
              sl.state && (
                <button key={sl.id} className="primary" onClick={() => onLoad(sl.state!)}>
                  {sl.label}
                  <span className="small muted">
                    {" "}
                    · {sl.state.player.name}, day {sl.state.day}
                  </span>
                </button>
              ),
          )}
          <button className={slots.some((s) => s.state) ? "" : "primary"} onClick={onNew}>
            New game
          </button>
        </div>
        <p className="small muted fine">
          Version 0.1 “First Shift”. A fan-made game inspired by the world of <em>Blade Runner</em>. Not affiliated with its owners.
        </p>
      </div>
    </div>
  );
}
