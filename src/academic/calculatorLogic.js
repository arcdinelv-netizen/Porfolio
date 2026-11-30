export function calculate(left, operator, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) return null;

  let result;
  if (operator === "+") result = left + right;
  else if (operator === "-") result = left - right;
  else if (operator === "*") result = left * right;
  else if (operator === "/") result = right === 0 ? NaN : left / right;
  else return right;

  if (!Number.isFinite(result)) return null;
  return Number(result.toPrecision(12));
}

export function formatNumber(value) {
  return String(value);
}

export function toPercentage(value) {
  if (!Number.isFinite(value)) return null;
  return Number((value / 100).toPrecision(12));
}