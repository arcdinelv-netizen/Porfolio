import { useEffect, useState } from "react";
import { Delete, History } from "lucide-react";
import { calculate, formatNumber, toPercentage } from "./calculatorLogic.js";

const operatorSymbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };

export default function AcademicCalculator() {
  const [display, setDisplay] = useState("0");
  const [pendingValue, setPendingValue] = useState(null);
  const [pendingOperator, setPendingOperator] = useState(null);
  const [awaitingOperand, setAwaitingOperand] = useState(false);
  const [expression, setExpression] = useState("");
  const [history, setHistory] = useState([]);

  const clearAll = () => {
    setDisplay("0");
    setPendingValue(null);
    setPendingOperator(null);
    setAwaitingOperand(false);
    setExpression("");
  };

  const enterDigit = (digit) => {
    if (display === "Error" || awaitingOperand) {
      setDisplay(digit === "." ? "0." : digit);
      setAwaitingOperand(false);
      setExpression("");
      return;
    }
    if (digit === "." && display.includes(".")) return;
    setDisplay((current) => current === "0" && digit !== "." ? digit : `${current}${digit}`);
  };

  const chooseOperator = (operator) => {
    if (display === "Error") return;
    const currentValue = Number(display);
    let nextValue = currentValue;

    if (pendingOperator && pendingValue !== null && !awaitingOperand) {
      const result = calculate(pendingValue, pendingOperator, currentValue);
      if (result === null) {
        setDisplay("Error");
        setPendingValue(null);
        setPendingOperator(null);
        setAwaitingOperand(true);
        setExpression("Cannot divide by zero");
        return;
      }
      nextValue = result;
      setDisplay(formatNumber(result));
    }

    setPendingValue(nextValue);
    setPendingOperator(operator);
    setAwaitingOperand(true);
    setExpression(`${formatNumber(nextValue)} ${operatorSymbols[operator]}`);
  };

  const calculateResult = () => {
    if (!pendingOperator || pendingValue === null || display === "Error" || awaitingOperand) return;
    const rightValue = Number(display);
    const result = calculate(pendingValue, pendingOperator, rightValue);
    if (result === null) {
      setDisplay("Error");
      setExpression("Cannot divide by zero");
    } else {
      const historyEntry = `${formatNumber(pendingValue)} ${operatorSymbols[pendingOperator]} ${formatNumber(rightValue)} = ${formatNumber(result)}`;
      setDisplay(formatNumber(result));
      setExpression(historyEntry);
      setHistory((items) => [historyEntry, ...items].slice(0, 5));
    }
    setPendingValue(null);
    setPendingOperator(null);
    setAwaitingOperand(true);
  };

  const applyPercentage = () => {
    if (display === "Error") return;
    setDisplay(formatNumber(toPercentage(Number(display))));
    setAwaitingOperand(false);
  };

  const toggleSign = () => {
    if (display === "Error") return;
    const value = Number(display);
    setDisplay(formatNumber(value === 0 ? 0 : -value));
    setAwaitingOperand(false);
  };

  const deleteDigit = () => {
    if (display === "Error") {
      clearAll();
      return;
    }
    if (awaitingOperand) return;
    const nextDisplay = display.length > 1 ? display.slice(0, -1) : "0";
    setDisplay(nextDisplay === "-" ? "0" : nextDisplay);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (/^[0-9.]$/.test(event.key)) {
        event.preventDefault();
        enterDigit(event.key);
      } else if (["+", "-", "*", "/"].includes(event.key)) {
        event.preventDefault();
        chooseOperator(event.key);
      } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculateResult();
      } else if (event.key === "Backspace") {
        event.preventDefault();
        deleteDigit();
      } else if (event.key === "Escape") {
        clearAll();
      } else if (event.key === "%") {
        applyPercentage();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const keyDefinitions = [
    { label: "AC", action: clearAll, style: "utility" },
    { label: "±", action: toggleSign, style: "utility" },
    { label: "%", action: applyPercentage, style: "utility" },
    { label: "÷", action: () => chooseOperator("/"), style: "operator" },
    { label: "7", action: () => enterDigit("7") },
    { label: "8", action: () => enterDigit("8") },
    { label: "9", action: () => enterDigit("9") },
    { label: "×", action: () => chooseOperator("*"), style: "operator" },
    { label: "4", action: () => enterDigit("4") },
    { label: "5", action: () => enterDigit("5") },
    { label: "6", action: () => enterDigit("6") },
    { label: "−", action: () => chooseOperator("-"), style: "operator" },
    { label: "1", action: () => enterDigit("1") },
    { label: "2", action: () => enterDigit("2") },
    { label: "3", action: () => enterDigit("3") },
    { label: "+", action: () => chooseOperator("+"), style: "operator" },
    { label: "0", action: () => enterDigit("0"), style: "wide" },
    { label: ".", action: () => enterDigit(".") },
    { label: "=", action: calculateResult, style: "equals" },
  ];

  return (
    <section className="academic-demo calculator-demo" aria-label="Interactive calculator">
      <div className="academic-demo-heading">
        <div>
          <span className="mono">INTERACTIVE PREVIEW</span>
          <h2>Calculator</h2>
        </div>
        <span className="calculator-keyboard-hint">Keyboard enabled</span>
      </div>
      <div className="calculator-layout">
        <div className="calculator-body">
          <div className="calculator-display" aria-live="polite" aria-atomic="true">
            <span className="calculator-expression">{expression || "Ready"}</span>
            <output>{display}</output>
          </div>
          <div className="calculator-keys">
            {keyDefinitions.map((key) => (
              <button
                className={`calculator-key${key.style ? ` is-${key.style}` : ""}`}
                type="button"
                key={key.label}
                onClick={key.action}
                aria-label={key.label === "AC" ? "Clear all" : key.label === "=" ? "Calculate result" : key.label === "±" ? "Toggle positive or negative" : key.label}
              >
                {key.label}
              </button>
            ))}
            <button className="calculator-key is-delete" type="button" onClick={deleteDigit} aria-label="Delete last digit">
              <Delete size={18} />
            </button>
          </div>
        </div>
        <aside className="calculator-history" aria-label="Recent calculations">
          <div className="calculator-history-heading"><History size={15} /><span>Recent</span></div>
          {history.length ? (
            <ol>{history.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ol>
          ) : (
            <p>Completed calculations appear here.</p>
          )}
        </aside>
      </div>
    </section>
  );
}