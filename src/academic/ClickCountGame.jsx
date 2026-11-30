import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CLICK_GAME_DURATION, getClickScore, getRemainingTime } from "./clickCountLogic.js";

const BEST_SCORE_KEY = "portfolio-click-count-best";

function readBestScore() {
  try {
    return Number(window.localStorage.getItem(BEST_SCORE_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function ClickCountGame() {
  const [phase, setPhase] = useState("ready");
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(CLICK_GAME_DURATION);
  const [bestScore, setBestScore] = useState(readBestScore);
  const deadlineRef = useRef(0);
  const clicksRef = useRef(0);

  useEffect(() => {
    if (phase !== "playing") return undefined;

    const timerId = window.setInterval(() => {
      const remaining = getRemainingTime(deadlineRef.current);
      setTimeLeft(remaining);
      if (remaining === 0) {
        setBestScore((score) => Math.max(score, clicksRef.current));
        setPhase("finished");
      }
    }, 50);

    return () => window.clearInterval(timerId);
  }, [phase]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
    } catch {
      // The game remains playable when browser storage is unavailable.
    }
  }, [bestScore]);

  const startGame = () => {
    clicksRef.current = 0;
    setClicks(0);
    setTimeLeft(CLICK_GAME_DURATION);
    deadlineRef.current = Date.now() + CLICK_GAME_DURATION;
    setPhase("playing");
  };

  const resetGame = () => {
    clicksRef.current = 0;
    setPhase("ready");
    setClicks(0);
    setTimeLeft(CLICK_GAME_DURATION);
    deadlineRef.current = 0;
  };

  const seconds = Math.ceil(timeLeft / 1000);
  const progress = (timeLeft / CLICK_GAME_DURATION) * 100;

  return (
    <section className="academic-demo click-game-demo" aria-label="Interactive Click Count Game">
      <div className="academic-demo-heading">
        <div>
          <span className="mono">INTERACTIVE PREVIEW</span>
          <h2>Click Count</h2>
        </div>
        <button className="game-reset icon-button" type="button" onClick={resetGame} aria-label="Reset game">
          <RotateCcw size={17} />
        </button>
      </div>
      <div className="click-game-stats">
        <div className="click-game-stat"><span>TIME</span><strong className={seconds <= 3 && phase === "playing" ? "is-urgent" : ""}>{seconds}<small>s</small></strong></div>
        <div className="click-game-stat"><span>CLICKS</span><strong key={clicks} className="click-game-count">{clicks}</strong></div>
        <div className="click-game-stat"><span>BEST</span><strong>{bestScore}</strong></div>
      </div>
      <div className="click-game-progress" aria-label={`${Math.ceil(progress)} percent time remaining`}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className={`click-game-arena is-${phase}`}>
        {phase === "playing" ? (
          <button className="click-game-target" type="button" onClick={() => {
            clicksRef.current += 1;
            setClicks(clicksRef.current);
          }} aria-label="Click to score">
            <span key={clicks}>+</span>
          </button>
        ) : phase === "finished" ? (
          <div className="click-game-finish" aria-live="polite">
            <span className="mono">TIME'S UP</span>
            <strong>{clicks}<small> clicks</small></strong>
            <p>{clicks >= bestScore && clicks > 0 ? "New personal best." : "Try another round."}</p>
            <button className="button button-primary" type="button" onClick={startGame}>Play again</button>
          </div>
        ) : (
          <div className="click-game-ready">
            <span className="click-game-mark" aria-hidden="true">+</span>
            <p>Tap as quickly as you can for 10 seconds.</p>
            <button className="button button-primary" type="button" onClick={startGame}>Start game</button>
          </div>
        )}
      </div>
      <p className="click-game-scoreline">Score <strong>{getClickScore(clicks)}</strong><span>10 points per click</span></p>
    </section>
  );
}