const SEARCH_VALUES = [3, 7, 11, 15, 19, 23, 27, 31, 35];
const SORT_VALUES = [38, 27, 43, 3, 9, 82, 10];

function arrayFrame(values, message, details = {}) {
  return {
    type: "array",
    values: [...values],
    activeIndices: [],
    message,
    ...details,
  };
}

function binarySearchSteps(target) {
  const searchTarget = Number.isFinite(target) ? target : 23;
  const values = [...SEARCH_VALUES];
  const steps = [];
  let low = 0;
  let high = values.length - 1;

  steps.push(arrayFrame(values, `Search the sorted list for ${searchTarget}.`, { low, high }));

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    steps.push(arrayFrame(values, `Compare ${values[middle]} at the midpoint with ${searchTarget}.`, {
      low,
      high,
      activeIndices: [middle],
    }));

    if (values[middle] === searchTarget) {
      steps.push(arrayFrame(values, `Found ${searchTarget} at index ${middle}.`, {
        low,
        high,
        activeIndices: [middle],
        foundIndices: [middle],
        result: `Found ${searchTarget} at index ${middle}.`,
        done: true,
      }));
      return steps;
    }

    if (values[middle] < searchTarget) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }

    steps.push(arrayFrame(values, low <= high
      ? `Discard the half that cannot contain ${searchTarget}.`
      : `${searchTarget} is not in this list.`, {
      low,
      high,
      done: low > high,
      result: low > high ? `${searchTarget} was not found.` : undefined,
    }));
  }

  return steps;
}

function bubbleSortSteps() {
  const values = [...SORT_VALUES];
  const steps = [arrayFrame(values, "Compare neighboring values and swap them when out of order.")];

  for (let end = values.length - 1; end > 0; end -= 1) {
    let swapped = false;
    for (let index = 0; index < end; index += 1) {
      steps.push(arrayFrame(values, `Compare ${values[index]} and ${values[index + 1]}.`, {
        activeIndices: [index, index + 1],
      }));
      if (values[index] > values[index + 1]) {
        [values[index], values[index + 1]] = [values[index + 1], values[index]];
        swapped = true;
        steps.push(arrayFrame(values, `Swap them: ${values[index]} moves left and ${values[index + 1]} moves right.`, {
          activeIndices: [index, index + 1],
          kind: "swap",
        }));
      }
    }
    if (!swapped) break;
  }

  steps.push(arrayFrame(values, "Bubble sort is complete.", {
    result: values.join(", "),
    done: true,
  }));
  return steps;
}

function selectionSortSteps() {
  const values = [...SORT_VALUES];
  const steps = [arrayFrame(values, "Find the smallest remaining value and move it into place.")];

  for (let start = 0; start < values.length - 1; start += 1) {
    let smallest = start;
    for (let index = start + 1; index < values.length; index += 1) {
      steps.push(arrayFrame(values, `Compare ${values[index]} with the current minimum ${values[smallest]}.`, {
        activeIndices: [smallest, index],
        sortedThrough: start - 1,
      }));
      if (values[index] < values[smallest]) smallest = index;
    }

    if (smallest !== start) {
      [values[start], values[smallest]] = [values[smallest], values[start]];
      steps.push(arrayFrame(values, `Place ${values[start]} at sorted position ${start}.`, {
        activeIndices: [start, smallest],
        sortedThrough: start,
        kind: "swap",
      }));
    }
  }

  steps.push(arrayFrame(values, "Selection sort is complete.", {
    result: values.join(", "),
    done: true,
    sortedThrough: values.length - 1,
  }));
  return steps;
}

function mergeSortSteps() {
  const values = [...SORT_VALUES];
  const steps = [arrayFrame(values, "Merge sort divides the list, sorts each half, then merges the results.")];

  function sortRange(start, end) {
    if (start >= end) return;

    const middle = Math.floor((start + end) / 2);
    steps.push(arrayFrame(values, `Split indices ${start}–${end} into two smaller ranges.`, {
      range: [start, end],
      middle,
    }));
    sortRange(start, middle);
    sortRange(middle + 1, end);

    const left = values.slice(start, middle + 1);
    const right = values.slice(middle + 1, end + 1);
    let leftIndex = 0;
    let rightIndex = 0;
    let writeIndex = start;

    while (leftIndex < left.length && rightIndex < right.length) {
      steps.push(arrayFrame(values, `Compare ${left[leftIndex]} and ${right[rightIndex]} before merging.`, {
        range: [start, end],
        activeIndices: [start + leftIndex, middle + 1 + rightIndex],
      }));
      values[writeIndex] = left[leftIndex] <= right[rightIndex] ? left[leftIndex++] : right[rightIndex++];
      steps.push(arrayFrame(values, `Write ${values[writeIndex]} into index ${writeIndex}.`, {
        range: [start, end],
        activeIndices: [writeIndex],
        kind: "merge",
      }));
      writeIndex += 1;
    }

    while (leftIndex < left.length) {
      values[writeIndex] = left[leftIndex++];
      steps.push(arrayFrame(values, `Write remaining value ${values[writeIndex]} into index ${writeIndex}.`, {
        range: [start, end],
        activeIndices: [writeIndex],
        kind: "merge",
      }));
      writeIndex += 1;
    }

    while (rightIndex < right.length) {
      values[writeIndex] = right[rightIndex++];
      steps.push(arrayFrame(values, `Write remaining value ${values[writeIndex]} into index ${writeIndex}.`, {
        range: [start, end],
        activeIndices: [writeIndex],
        kind: "merge",
      }));
      writeIndex += 1;
    }
  }

  sortRange(0, values.length - 1);
  steps.push(arrayFrame(values, "Merge sort is complete.", {
    result: values.join(", "),
    done: true,
  }));
  return steps;
}

function fibonacciSteps() {
  const size = 10;
  const table = Array(size).fill(null);
  table[0] = 0;
  table[1] = 1;
  const steps = [{
    type: "table",
    table: [...table],
    activeIndices: [0, 1],
    message: "Set the two base cases: F(0) = 0 and F(1) = 1.",
  }];

  for (let index = 2; index < size; index += 1) {
    table[index] = table[index - 1] + table[index - 2];
    steps.push({
      type: "table",
      table: [...table],
      activeIndices: [index - 2, index - 1, index],
      message: `F(${index}) = F(${index - 1}) + F(${index - 2}) = ${table[index]}.`,
    });
  }

  steps.push({
    type: "table",
    table: [...table],
    activeIndices: [size - 1],
    message: "The table reuses previously computed values instead of repeating work.",
    result: `F(${size - 1}) = ${table[size - 1]}`,
    done: true,
  });
  return steps;
}

function recursionSteps() {
  const steps = [];
  const callStack = [];

  function factorial(value) {
    callStack.push(value);
    steps.push({
      type: "stack",
      stack: [...callStack],
      message: value <= 1 ? "Reach the base case: factorial(1) = 1." : `Call factorial(${value - 1}) from factorial(${value}).`,
    });

    if (value <= 1) {
      callStack.pop();
      steps.push({
        type: "stack",
        stack: [...callStack],
        message: "Return 1 from the base case.",
        returned: 1,
      });
      return 1;
    }

    const result = value * factorial(value - 1);
    callStack.pop();
    steps.push({
      type: "stack",
      stack: [...callStack],
      message: `Return ${value} × factorial(${value - 1}) = ${result}.`,
      returned: result,
    });
    return result;
  }

  const result = factorial(5);
  steps.push({
    type: "stack",
    stack: [],
    message: "All calls have returned.",
    result: `5! = ${result}`,
    done: true,
  });
  return steps;
}

function divideAndConquerSteps() {
  const values = [4, 8, 2, 10, 6, 3, 1, 7];
  const steps = [];
  const callStack = [];

  function sumRange(start, end) {
    callStack.push(`${start}–${end}`);
    steps.push({
      type: "stack",
      values,
      stack: [...callStack],
      activeRange: [start, end],
      message: `Solve the subproblem covering indices ${start}–${end}.`,
    });

    if (start === end) {
      const result = values[start];
      callStack.pop();
      steps.push({
        type: "stack",
        values,
        stack: [...callStack],
        activeRange: [start, end],
        message: `Base case: the sum of this one value is ${result}.`,
        returned: result,
      });
      return result;
    }

    const middle = Math.floor((start + end) / 2);
    steps.push({
      type: "stack",
      values,
      stack: [...callStack],
      activeRange: [start, end],
      middle,
      message: `Divide the range at index ${middle}.`,
    });
    const leftTotal = sumRange(start, middle);
    const rightTotal = sumRange(middle + 1, end);
    const result = leftTotal + rightTotal;
    callStack.pop();
    steps.push({
      type: "stack",
      values,
      stack: [...callStack],
      activeRange: [start, end],
      message: `Combine ${leftTotal} + ${rightTotal} = ${result}.`,
      returned: result,
    });
    return result;
  }

  const result = sumRange(0, values.length - 1);
  steps.push({
    type: "stack",
    values,
    stack: [],
    message: "Every subproblem has been combined.",
    result: `Sum = ${result}`,
    done: true,
  });
  return steps;
}

export const algorithmOptions = [
  { value: "binary-search", label: "Binary Search" },
  { value: "bubble-sort", label: "Bubble Sort" },
  { value: "merge-sort", label: "Merge Sort" },
  { value: "dynamic-programming", label: "Dynamic Programming · Fibonacci" },
  { value: "recursion", label: "Recursion · Factorial" },
  { value: "divide-and-conquer", label: "Divide and Conquer · Sum" },
  { value: "sorting-algorithms", label: "Sorting Algorithms · Selection Sort" },
];

export function createAlgorithmSteps(algorithm, target = 23) {
  switch (algorithm) {
    case "binary-search":
      return binarySearchSteps(target);
    case "bubble-sort":
      return bubbleSortSteps();
    case "merge-sort":
      return mergeSortSteps();
    case "dynamic-programming":
      return fibonacciSteps();
    case "recursion":
      return recursionSteps();
    case "divide-and-conquer":
      return divideAndConquerSteps();
    case "sorting-algorithms":
      return selectionSortSteps();
    default:
      return binarySearchSteps(target);
  }
}