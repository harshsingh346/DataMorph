import type { ExecutionStep, OperationTrace } from './types';

function makeRange(start: number, end: number): number[] {
  const out: number[] = [];
  for (let i = start; i <= end; i++) out.push(i);
  return out;
}

export function bubbleSortTrace(input: number[]): OperationTrace {
  const arr = [...input];
  const n = arr.length;
  const steps: ExecutionStep[] = [];
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    id: 0,
    tag: 'START',
    title: 'Initial array',
    explanation: `Begin Bubble Sort on ${n} elements. Larger values bubble to the right on each pass.`,
    snapshot: { kind: 'array', items: [...arr], sortedIndices: [] },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    comparisons: 0,
    swaps: 0,
    variables: [
      { name: 'n', value: String(n) },
      { name: 'comparisons', value: '0' },
      { name: 'swaps', value: '0' },
    ],
  });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `Compare arr[${j}] & arr[${j + 1}]`,
        explanation: `Compare ${arr[j]} and ${arr[j + 1]}. Swap if ${arr[j]} > ${arr[j + 1]}.`,
        snapshot: {
          kind: 'array',
          items: [...arr],
          compareIndices: [j, j + 1],
          sortedIndices: [...sorted],
        },
        lines: { python: 5, javascript: 5, c: 4, cpp: 5 },
        comparisons,
        swaps,
        variables: [
          { name: 'i', value: String(i) },
          { name: 'j', value: String(j) },
          { name: 'arr[j]', value: String(arr[j]) },
          { name: 'arr[j+1]', value: String(arr[j + 1]) },
        ],
      });

      if (arr[j] > arr[j + 1]) {
        const tmp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = tmp;
        swaps++;
        steps.push({
          id: steps.length,
          tag: 'SWAP',
          title: `Swap ${arr[j + 1]} and ${arr[j]}`,
          explanation: `Swapped positions ${j} and ${j + 1} so the larger value moves right.`,
          snapshot: {
            kind: 'array',
            items: [...arr],
            swapIndices: [j, j + 1],
            sortedIndices: [...sorted],
          },
          lines: { python: 6, javascript: 6, c: 6, cpp: 6 },
          comparisons,
          swaps,
          variables: [
            { name: 'i', value: String(i) },
            { name: 'j', value: String(j) },
            { name: 'swaps', value: String(swaps) },
          ],
        });
      }
    }
    sorted.push(n - 1 - i);
    steps.push({
      id: steps.length,
      tag: 'SORTED',
      title: `Pass ${i + 1} locked index ${n - 1 - i}`,
      explanation: `${arr[n - 1 - i]} is now in its final sorted position.`,
      snapshot: {
        kind: 'array',
        items: [...arr],
        sortedIndices: [...sorted],
      },
      lines: { python: 3, javascript: 3, c: 2, cpp: 3 },
      comparisons,
      swaps,
      variables: [
        { name: 'pass', value: String(i + 1) },
        { name: 'locked', value: String(arr[n - 1 - i]) },
      ],
    });
  }

  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'Array sorted',
    explanation: `Bubble Sort finished with ${comparisons} comparisons and ${swaps} swaps.`,
    snapshot: { kind: 'array', items: [...arr], sortedIndices: makeRange(0, n - 1) },
    lines: { python: 7, javascript: 10, c: 11, cpp: 10 },
    comparisons,
    swaps,
    variables: [
      { name: 'result', value: `[${arr.join(', ')}]` },
      { name: 'comparisons', value: String(comparisons) },
      { name: 'swaps', value: String(swaps) },
    ],
  });

  return {
    operationKey: 'sort-bubble',
    label: 'Bubble Sort',
    summary: `Sorted ${n} elements in ${comparisons} comparisons, ${swaps} swaps.`,
    output: arr.join(', '),
    steps,
  };
}

export function selectionSortTrace(input: number[]): OperationTrace {
  const arr = [...input];
  const n = arr.length;
  const steps: ExecutionStep[] = [];
  const sorted: number[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    id: 0,
    tag: 'START',
    title: 'Initial array',
    explanation: `Selection Sort scans for the smallest remaining item and places it at index i.`,
    snapshot: { kind: 'array', items: [...arr], sortedIndices: [] },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    comparisons: 0,
    swaps: 0,
    variables: [{ name: 'n', value: String(n) }],
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      id: steps.length,
      tag: 'POINTER',
      title: `Assume min at index ${i}`,
      explanation: `Start pass ${i + 1} with minIdx = ${i} (${arr[i]}).`,
      snapshot: { kind: 'array', items: [...arr], activeIndices: [minIdx], sortedIndices: [...sorted] },
      lines: { python: 4, javascript: 4, c: 3, cpp: 4 },
      comparisons,
      swaps,
      variables: [
        { name: 'i', value: String(i) },
        { name: 'minIdx', value: String(minIdx) },
        { name: 'minVal', value: String(arr[minIdx]) },
      ],
    });

    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const isSmaller = arr[j] < arr[minIdx];
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `Compare ${arr[j]} with min ${arr[minIdx]}`,
        explanation: isSmaller
          ? `${arr[j]} is smaller! Update minIdx to ${j}.`
          : `${arr[j]} is not smaller than ${arr[minIdx]}. Keep minIdx = ${minIdx}.`,
        snapshot: {
          kind: 'array',
          items: [...arr],
          compareIndices: [j, minIdx],
          activeIndices: [minIdx],
          sortedIndices: [...sorted],
        },
        lines: { python: 6, javascript: 6, c: 5, cpp: 6 },
        comparisons,
        swaps,
        variables: [
          { name: 'i', value: String(i) },
          { name: 'j', value: String(j) },
          { name: 'minIdx', value: String(isSmaller ? j : minIdx) },
        ],
      });
      if (isSmaller) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      const tmp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = tmp;
      swaps++;
      steps.push({
        id: steps.length,
        tag: 'SWAP',
        title: `Place min ${arr[i]} at index ${i}`,
        explanation: `Swap arr[${i}] and arr[${minIdx}].`,
        snapshot: {
          kind: 'array',
          items: [...arr],
          swapIndices: [i, minIdx],
          sortedIndices: [...sorted],
        },
        lines: { python: 8, javascript: 10, c: 11, cpp: 10 },
        comparisons,
        swaps,
        variables: [
          { name: 'i', value: String(i) },
          { name: 'minIdx', value: String(minIdx) },
          { name: 'swaps', value: String(swaps) },
        ],
      });
    }

    sorted.push(i);
    steps.push({
      id: steps.length,
      tag: 'SORTED',
      title: `Index ${i} finalized`,
      explanation: `${arr[i]} is locked into sorted position ${i}.`,
      snapshot: { kind: 'array', items: [...arr], sortedIndices: [...sorted] },
      lines: { python: 3, javascript: 3, c: 2, cpp: 3 },
      comparisons,
      swaps,
      variables: [{ name: 'sortedPrefix', value: String(sorted.length) }],
    });
  }

  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'Array sorted',
    explanation: `Selection Sort finished with ${comparisons} comparisons and only ${swaps} swaps.`,
    snapshot: { kind: 'array', items: [...arr], sortedIndices: makeRange(0, n - 1) },
    lines: { python: 9, javascript: 12, c: 13, cpp: 12 },
    comparisons,
    swaps,
    variables: [
      { name: 'result', value: `[${arr.join(', ')}]` },
      { name: 'swaps', value: String(swaps) },
    ],
  });

  return {
    operationKey: 'sort-selection',
    label: 'Selection Sort',
    summary: `Sorted ${n} elements in ${comparisons} comparisons, ${swaps} swaps.`,
    output: arr.join(', '),
    steps,
  };
}

export function insertionSortTrace(input: number[]): OperationTrace {
  const arr = [...input];
  const n = arr.length;
  const steps: ExecutionStep[] = [];
  let comparisons = 0;
  let swaps = 0;

  steps.push({
    id: 0,
    tag: 'START',
    title: 'Initial array',
    explanation: `First element (${arr[0]}) forms a sorted prefix of length 1.`,
    snapshot: { kind: 'array', items: [...arr], sortedIndices: [0] },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    comparisons: 0,
    swaps: 0,
    variables: [
      { name: 'n', value: String(n) },
      { name: 'prefix', value: `[${arr[0]}]` },
    ],
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    steps.push({
      id: steps.length,
      tag: 'POINTER',
      title: `Pick key = ${key}`,
      explanation: `Select arr[${i}] = ${key} to insert into the sorted left subarray.`,
      snapshot: {
        kind: 'array',
        items: [...arr],
        activeIndices: [i],
        sortedIndices: makeRange(0, i - 1),
        pivotValue: key,
      },
      lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
      comparisons,
      swaps,
      variables: [
        { name: 'i', value: String(i) },
        { name: 'key', value: String(key) },
        { name: 'j', value: String(j) },
      ],
    });

    while (j >= 0) {
      comparisons++;
      if (arr[j] > key) {
        steps.push({
          id: steps.length,
          tag: 'SWAP',
          title: `Shift ${arr[j]} right`,
          explanation: `${arr[j]} > ${key}, so shift ${arr[j]} to index ${j + 1}.`,
          snapshot: {
            kind: 'array',
            items: [...arr],
            compareIndices: [j],
            swapIndices: [j, j + 1],
            pivotValue: key,
          },
          lines: { python: 6, javascript: 6, c: 6, cpp: 6 },
          comparisons,
          swaps,
          variables: [
            { name: 'key', value: String(key) },
            { name: 'j', value: String(j) },
            { name: 'arr[j]', value: String(arr[j]) },
          ],
        });
        arr[j + 1] = arr[j];
        swaps++;
        j--;
      } else {
        steps.push({
          id: steps.length,
          tag: 'COMPARE',
          title: `${arr[j]} ≤ ${key} — stop`,
          explanation: `Found insertion point at index ${j + 1}.`,
          snapshot: {
            kind: 'array',
            items: [...arr],
            compareIndices: [j],
            sortedIndices: makeRange(0, i - 1),
            pivotValue: key,
          },
          lines: { python: 5, javascript: 5, c: 5, cpp: 5 },
          comparisons,
          swaps,
          variables: [
            { name: 'key', value: String(key) },
            { name: 'insertAt', value: String(j + 1) },
          ],
        });
        break;
      }
    }

    arr[j + 1] = key;
    steps.push({
      id: steps.length,
      tag: 'INSERT',
      title: `Insert ${key} at index ${j + 1}`,
      explanation: `Sorted prefix now covers indices 0 through ${i}.`,
      snapshot: {
        kind: 'array',
        items: [...arr],
        activeIndices: [j + 1],
        sortedIndices: makeRange(0, i),
      },
      lines: { python: 8, javascript: 9, c: 9, cpp: 9 },
      comparisons,
      swaps,
      variables: [
        { name: 'key', value: String(key) },
        { name: 'index', value: String(j + 1) },
      ],
    });
  }

  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'Array sorted',
    explanation: `Insertion Sort finished with ${comparisons} comparisons and ${swaps} shifts.`,
    snapshot: { kind: 'array', items: [...arr], sortedIndices: makeRange(0, n - 1) },
    lines: { python: 9, javascript: 11, c: 11, cpp: 11 },
    comparisons,
    swaps,
    variables: [{ name: 'result', value: `[${arr.join(', ')}]` }],
  });

  return {
    operationKey: 'sort-insertion',
    label: 'Insertion Sort',
    summary: `Sorted ${n} elements in ${comparisons} comparisons, ${swaps} shifts.`,
    output: arr.join(', '),
    steps,
  };
}

export function linearSearchTrace(input: number[], target: number): OperationTrace {
  const arr = [...input];
  const steps: ExecutionStep[] = [
    {
      id: 0,
      tag: 'START',
      title: `Search for ${target}`,
      explanation: `Linear Search checks each element from index 0 to ${arr.length - 1}.`,
      snapshot: { kind: 'array', items: [...arr] },
      lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
      comparisons: 0,
      variables: [
        { name: 'target', value: String(target) },
        { name: 'n', value: String(arr.length) },
      ],
    },
  ];

  for (let i = 0; i < arr.length; i++) {
    const match = arr[i] === target;
    steps.push({
      id: steps.length,
      tag: match ? 'FOUND' : 'COMPARE',
      title: match ? `Found ${target} at index ${i}` : `Check index ${i} (${arr[i]})`,
      explanation: match
        ? `arr[${i}] equals ${target}! Returning index ${i}.`
        : `${arr[i]} ≠ ${target}. Advance to the next element.`,
      snapshot: {
        kind: 'array',
        items: [...arr],
        compareIndices: match ? [] : [i],
        foundIndex: match ? i : null,
      },
      lines: match
        ? { python: 4, javascript: 4, c: 4, cpp: 4 }
        : { python: 3, javascript: 3, c: 3, cpp: 3 },
      comparisons: i + 1,
      variables: [
        { name: 'i', value: String(i) },
        { name: 'arr[i]', value: String(arr[i]) },
        { name: 'target', value: String(target) },
      ],
    });
    if (match) {
      return {
        operationKey: 'search-linear',
        label: `Linear Search (${target})`,
        summary: `Found ${target} at index ${i} in ${i + 1} comparison${i === 0 ? '' : 's'}.`,
        output: `Index ${i}`,
        steps,
      };
    }
  }

  steps.push({
    id: steps.length,
    tag: 'MISS',
    title: `${target} not found`,
    explanation: `Checked all ${arr.length} elements without matching ${target}. Return -1.`,
    snapshot: { kind: 'array', items: [...arr] },
    lines: { python: 5, javascript: 7, c: 7, cpp: 7 },
    comparisons: arr.length,
    variables: [{ name: 'return', value: '-1' }],
  });

  return {
    operationKey: 'search-linear',
    label: `Linear Search (${target})`,
    summary: `${target} not found after ${arr.length} comparisons.`,
    output: '-1',
    steps,
  };
}

export function isSortedAscending(arr: number[]): boolean {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

export function binarySearchTrace(input: number[], target: number): OperationTrace {
  const arr = [...input].sort((a, b) => a - b);
  const autoSorted = !isSortedAscending(input);
  let low = 0;
  let high = arr.length - 1;
  let comparisons = 0;

  const steps: ExecutionStep[] = [
    {
      id: 0,
      tag: 'START',
      title: `Initialize bounds [0, ${high}]`,
      explanation: autoSorted
        ? `Input was sorted to [${arr.join(', ')}] because Binary Search requires ascending order.`
        : `Set low = 0 and high = ${high}. Target is ${target}.`,
      snapshot: { kind: 'array', items: [...arr], searchRange: [low, high] },
      lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
      comparisons: 0,
      variables: [
        { name: 'low', value: String(low) },
        { name: 'high', value: String(high) },
        { name: 'target', value: String(target) },
      ],
    },
  ];

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comparisons++;

    steps.push({
      id: steps.length,
      tag: 'COMPARE',
      title: `Check mid = ${mid} (${arr[mid]})`,
      explanation: `Search range [${low}, ${high}]. Compare arr[${mid}] = ${arr[mid]} against ${target}.`,
      snapshot: { kind: 'array', items: [...arr], searchRange: [low, high], midIndex: mid },
      lines: { python: 4, javascript: 4, c: 4, cpp: 4 },
      comparisons,
      variables: [
        { name: 'low', value: String(low) },
        { name: 'mid', value: String(mid) },
        { name: 'high', value: String(high) },
        { name: 'arr[mid]', value: String(arr[mid]) },
      ],
    });

    if (arr[mid] === target) {
      steps.push({
        id: steps.length,
        tag: 'FOUND',
        title: `Found ${target} at index ${mid}`,
        explanation: `Match found in ${comparisons} comparison${comparisons === 1 ? '' : 's'}!`,
        snapshot: { kind: 'array', items: [...arr], searchRange: [mid, mid], midIndex: mid, foundIndex: mid },
        lines: { python: 6, javascript: 6, c: 6, cpp: 6 },
        comparisons,
        variables: [
          { name: 'mid', value: String(mid) },
          { name: 'return', value: String(mid) },
        ],
      });
      return {
        operationKey: 'search-binary',
        label: `Binary Search (${target})`,
        summary: `Found ${target} at index ${mid} in ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
        output: `Index ${mid}`,
        steps,
      };
    }

    if (arr[mid] < target) {
      low = mid + 1;
      steps.push({
        id: steps.length,
        tag: 'POINTER',
        title: `${arr[mid]} < ${target} → discard left half`,
        explanation: `Move low to ${low}. Next range is [${low}, ${high}].`,
        snapshot: { kind: 'array', items: [...arr], searchRange: low <= high ? [low, high] : null, midIndex: mid },
        lines: { python: 8, javascript: 8, c: 8, cpp: 8 },
        comparisons,
        variables: [
          { name: 'low', value: String(low) },
          { name: 'high', value: String(high) },
        ],
      });
    } else {
      high = mid - 1;
      steps.push({
        id: steps.length,
        tag: 'POINTER',
        title: `${arr[mid]} > ${target} → discard right half`,
        explanation: `Move high to ${high}. Next range is [${low}, ${high}].`,
        snapshot: { kind: 'array', items: [...arr], searchRange: low <= high ? [low, high] : null, midIndex: mid },
        lines: { python: 10, javascript: 10, c: 10, cpp: 10 },
        comparisons,
        variables: [
          { name: 'low', value: String(low) },
          { name: 'high', value: String(high) },
        ],
      });
    }
  }

  steps.push({
    id: steps.length,
    tag: 'MISS',
    title: `${target} not found`,
    explanation: `Search range collapsed (low > high) after ${comparisons} comparisons. Return -1.`,
    snapshot: { kind: 'array', items: [...arr], searchRange: null },
    lines: { python: 11, javascript: 13, c: 13, cpp: 13 },
    comparisons,
    variables: [{ name: 'return', value: '-1' }],
  });

  return {
    operationKey: 'search-binary',
    label: `Binary Search (${target})`,
    summary: `${target} not found after ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
    output: '-1',
    steps,
  };
}
