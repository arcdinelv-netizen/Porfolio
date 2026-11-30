import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { algorithmOptions, createAlgorithmSteps } from "./algorithmSteps.js";

export default function AlgorithmVisualizer() {
  const [algorithm, setAlgorithm] = useState("binary-search");
  const [target, setTarget] = useState("23");
  const [stepIndex, setStepIndex] = useState(0);
  const [speed, setSpeed] = useState(650);
  const [isPlaying, setIsPlaying] = useState(false);
  const steps = useMemo(
    () => createAlgorithmSteps(algorithm, Number(target)),
    [algorithm, target],
  );
  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timerId = window.setTimeout(() => {
      const nextIndex = Math.min(stepIndex + 1, steps.length - 1);
      setStepIndex(nextIndex);
      if (nextIndex === steps.length - 1) setIsPlaying(false);
    }, speed);
    return () => window.clearTimeout(timerId);
  }, [isPlaying, stepIndex, speed, steps.length]);

  const reset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  const changeAlgorithm = (event) => {
    setAlgorithm(event.target.value);
    setIsPlaying(false);
    setStepIndex(0);
  };

  const stepBackward = () => {
    setIsPlaying(false);
    setStepIndex((index) => Math.max(0, index - 1));
  };

  const stepForward = () => {
    setIsPlaying(false);
    setStepIndex((index) => Math.min(steps.length - 1, index + 1));
  };

  const maxValue = currentStep.values ? Math.max(...currentStep.values) : 1;

  return (
    <section className="academic-demo algorithm-demo" aria-label="Interactive algorithm visualizer">
      <div className="academic-demo-heading">
        <div>
          <span className="mono">INTERACTIVE PREVIEW</span>
          <h2>Algorithm Lab</h2>
        </div>
        <label className="algorithm-select-label">
          <span className="mono">ALGORITHM</span>
          <select value={algorithm} onChange={changeAlgorithm}>
            {algorithmOptions.map((option) => (
              <option value={option.value} key={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="algorithm-controls-row">
        {algorithm === "binary-search" && (
          <label className="algorithm-target-control">
            <span>Search for</span>
            <input type="number" value={target} onChange={(event) => {
              setTarget(event.target.value);
              setIsPlaying(false);
              setStepIndex(0);
            }} />
          </label>
        )}
        <span className="algorithm-step-count mono">STEP {String(stepIndex + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span>
      </div>

      <div className={`algorithm-stage is-${currentStep.type}`}>
        {currentStep.values && currentStep.type === "array" && (
          <div className="algorithm-bars" role="img" aria-label={`Current values: ${currentStep.values.join(", ")}`}>
            {currentStep.values.map((value, index) => {
              const isOutsideRange = Number.isInteger(currentStep.low)
                && (index < currentStep.low || index > currentStep.high);
              const inMergeRange = currentStep.range
                && index >= currentStep.range[0]
                && index <= currentStep.range[1];
              const isFound = currentStep.foundIndices?.includes(index);
              const isSorted = Number.isInteger(currentStep.sortedThrough) && index <= currentStep.sortedThrough;
              const classes = [
                "algorithm-value",
                currentStep.activeIndices?.includes(index) ? "is-active" : "",
                isOutsideRange ? "is-outside" : "",
                inMergeRange ? "is-range" : "",
                isFound || isSorted ? "is-complete" : "",
              ].filter(Boolean).join(" ");
              return (
                <div className={classes} key={`${index}-${value}`}>
                  <span className="algorithm-value-bar" style={{ height: `${Math.max(14, (value / maxValue) * 100)}%` }} />
                  <strong>{value}</strong>
                  <small>{index}</small>
                </div>
              );
            })}
          </div>
        )}

        {currentStep.type === "table" && (
          <div className="algorithm-table" role="table" aria-label="Dynamic programming table">
            {currentStep.table.map((value, index) => (
              <div className={`algorithm-table-cell${currentStep.activeIndices.includes(index) ? " is-active" : ""}`} role="cell" key={index}>
                <small>F({index})</small>
                <strong>{value ?? "·"}</strong>
              </div>
            ))}
          </div>
        )}

        {currentStep.type === "stack" && (
          <div className="algorithm-stack-scene">
            {currentStep.values && (
              <div className="algorithm-mini-values" aria-label={`Input values ${currentStep.values.join(", ")}`}>
                {currentStep.values.map((value, index) => (
                  <span className={currentStep.activeRange && index >= currentStep.activeRange[0] && index <= currentStep.activeRange[1] ? "is-active" : ""} key={index}>{value}</span>
                ))}
              </div>
            )}
            <div className="algorithm-call-stack" aria-label="Function call stack">
              {currentStep.stack?.length ? [...currentStep.stack].reverse().map((call, index) => (
                <div className={`algorithm-stack-frame${index === 0 ? " is-current" : ""}`} key={`${call}-${index}`}>
                  {typeof call === "number" ? `factorial(${call})` : `sum(${call})`}
                </div>
              )) : <p className="algorithm-stack-empty">Call stack is clear</p>}
            </div>
          </div>
        )}
      </div>

      <p className="algorithm-step-message" aria-live="polite">{currentStep.message}</p>
      {currentStep.result && <p className="algorithm-result"><span>RESULT</span><strong>{currentStep.result}</strong></p>}

      <div className="algorithm-playback">
        <div className="algorithm-playback-buttons">
          <button className="icon-button" type="button" onClick={stepBackward} disabled={stepIndex === 0} aria-label="Previous step">
            <ChevronLeft size={18} />
          </button>
          <button className="algorithm-play-button" type="button" onClick={() => {
            if (isPlaying) setIsPlaying(false);
            else {
              if (stepIndex === steps.length - 1) setStepIndex(0);
              setIsPlaying(true);
            }
          }} aria-label={isPlaying ? "Pause algorithm" : "Play algorithm"}>
            {isPlaying ? <Pause size={17} /> : <Play size={17} />}
          </button>
          <button className="icon-button" type="button" onClick={stepForward} disabled={stepIndex === steps.length - 1} aria-label="Next step">
            <ChevronRight size={18} />
          </button>
          <button className="icon-button algorithm-reset" type="button" onClick={reset} aria-label="Reset algorithm">
            <RotateCcw size={16} />
          </button>
        </div>
        <label className="algorithm-speed-control">
          <span className="mono">SPEED</span>
          <input type="range" min="150" max="1500" step="50" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
        </label>
      </div>
    </section>
  );
}