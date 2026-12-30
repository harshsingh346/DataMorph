import type {
  BSTNodeData,
  ExecutionStep,
  OperationTrace,
} from './types';

export const MAX_LINEAR_SIZE = 8;
export const MAX_BST_NODES = 15;

export function parseNumberInput(raw: string): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please enter a number.' };
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { ok: false, error: 'Enter a valid whole integer (e.g., 42).' };
  }
  const num = Number(trimmed);
  if (num < -999 || num > 999) {
    return { ok: false, error: 'Keep values between -999 and 999 for clear labels.' };
  }
  return { ok: true, value: num };
}

export function parseNumberList(raw: string, minLen = 2, maxLen = 14): { ok: true; values: number[] } | { ok: false; error: string } {
  const parts = raw
    .split(/[\s,]+/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length < minLen) {
    return { ok: false, error: `Enter at least ${minLen} numbers separated by commas.` };
  }
  if (parts.length > maxLen) {
    return { ok: false, error: `Use at most ${maxLen} numbers for clean animation.` };
  }
  const values: number[] = [];
  for (const part of parts) {
    if (!/^-?\d+$/.test(part)) {
      return { ok: false, error: `"${part}" is not a valid integer.` };
    }
    const n = Number(part);
    if (n < -99 || n > 999) {
      return { ok: false, error: 'Keep array values between -99 and 999.' };
    }
    values.push(n);
  }
  return { ok: true, values };
}

export function cloneBST(node: BSTNodeData | null): BSTNodeData | null {
  if (!node) return null;
  return {
    value: node.value,
    left: cloneBST(node.left),
    right: cloneBST(node.right),
  };
}

export function countBSTNodes(node: BSTNodeData | null): number {
  if (!node) return 0;
  return 1 + countBSTNodes(node.left) + countBSTNodes(node.right);
}

export function buildBSTFromValues(values: number[]): BSTNodeData | null {
  let root: BSTNodeData | null = null;
  for (const v of values) {
    root = insertBSTNodeRaw(root, v);
  }
  return root;
}

function insertBSTNodeRaw(root: BSTNodeData | null, value: number): BSTNodeData {
  if (!root) return { value, left: null, right: null };
  if (value < root.value) {
    return { ...root, left: insertBSTNodeRaw(root.left, value) };
  }
  if (value > root.value) {
    return { ...root, right: insertBSTNodeRaw(root.right, value) };
  }
  return root;
}

// ---------- STACK ----------

export function stackPush(items: number[], value: number): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  const cap = MAX_LINEAR_SIZE;

  steps.push({
    id: 0,
    tag: 'START',
    title: 'Check capacity',
    explanation: `Verify whether stack size (${items.length}) has reached capacity (${cap}).`,
    snapshot: { kind: 'stack', items: [...items], highlightIndex: items.length > 0 ? items.length - 1 : null },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    variables: [
      { name: 'len', value: String(items.length) },
      { name: 'capacity', value: String(cap) },
      { name: 'value', value: String(value) },
    ],
  });

  if (items.length >= cap) {
    steps.push({
      id: 1,
      tag: 'MISS',
      title: 'Stack overflow',
      explanation: `Stack is full at ${cap} items. Cannot push ${value}.`,
      snapshot: { kind: 'stack', items: [...items], highlightIndex: items.length - 1 },
      lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
      variables: [
        { name: 'top', value: String(items.length - 1) },
        { name: 'result', value: 'Overflow' },
      ],
    });
    return {
      items: [...items],
      trace: {
        operationKey: 'stack-push',
        label: `Push ${value}`,
        summary: `Overflow: stack already holds ${cap} items.`,
        error: `Stack overflow: maximum capacity (${cap}) reached.`,
        steps,
      },
    };
  }

  const next = [...items, value];
  steps.push({
    id: 1,
    tag: 'INSERT',
    title: `Place ${value} at top`,
    explanation: `Append ${value} to the top of the stack at index ${next.length - 1}.`,
    snapshot: { kind: 'stack', items: [...next], actionIndex: next.length - 1 },
    lines: { python: 4, javascript: 5, c: 6, cpp: 5 },
    variables: [
      { name: 'top', value: String(next.length - 1) },
      { name: 'value', value: String(value) },
      { name: 'size', value: String(next.length) },
    ],
  });

  steps.push({
    id: 2,
    tag: 'DONE',
    title: 'Return new top',
    explanation: `Stack now has ${next.length} element${next.length === 1 ? '' : 's'}. Top element is ${value}.`,
    snapshot: { kind: 'stack', items: [...next], highlightIndex: next.length - 1 },
    lines: { python: 5, javascript: 6, c: 7, cpp: 6 },
    variables: [
      { name: 'top', value: String(next.length - 1) },
      { name: 'return', value: String(value) },
    ],
  });

  return {
    items: next,
    trace: {
      operationKey: 'stack-push',
      label: `Push ${value}`,
      summary: `Pushed ${value} onto index ${next.length - 1}.`,
      output: String(value),
      steps,
    },
  };
}

export function stackPop(items: number[]): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  steps.push({
    id: 0,
    tag: 'START',
    title: 'Check empty state',
    explanation: `Confirm stack is not empty (current size: ${items.length}).`,
    snapshot: { kind: 'stack', items: [...items], highlightIndex: items.length > 0 ? items.length - 1 : null },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    variables: [
      { name: 'size', value: String(items.length) },
      { name: 'top', value: String(items.length - 1) },
    ],
  });

  if (items.length === 0) {
    steps.push({
      id: 1,
      tag: 'MISS',
      title: 'Stack underflow',
      explanation: 'Nothing to remove because the stack is empty.',
      snapshot: { kind: 'stack', items: [] },
      lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
      variables: [
        { name: 'top', value: '-1' },
        { name: 'result', value: 'Underflow' },
      ],
    });
    return {
      items: [],
      trace: {
        operationKey: 'stack-pop',
        label: 'Pop top',
        summary: 'Underflow: stack is empty.',
        error: 'Stack underflow: cannot pop from an empty stack.',
        steps,
      },
    };
  }

  const removed = items[items.length - 1];
  const next = items.slice(0, -1);

  steps.push({
    id: 1,
    tag: 'DELETE',
    title: `Remove ${removed}`,
    explanation: `Read top value ${removed} from index ${items.length - 1} and decrement top pointer.`,
    snapshot: { kind: 'stack', items: [...items], actionIndex: items.length - 1 },
    lines: { python: 4, javascript: 5, c: 5, cpp: 5 },
    variables: [
      { name: 'value', value: String(removed) },
      { name: 'oldTop', value: String(items.length - 1) },
    ],
  });

  steps.push({
    id: 2,
    tag: 'DONE',
    title: `Returned ${removed}`,
    explanation: next.length
      ? `Popped ${removed}. New top element is ${next[next.length - 1]}.`
      : `Popped ${removed}. Stack is now empty.`,
    snapshot: { kind: 'stack', items: [...next], highlightIndex: next.length > 0 ? next.length - 1 : null },
    lines: { python: 5, javascript: 6, c: 7, cpp: 7 },
    variables: [
      { name: 'return', value: String(removed) },
      { name: 'newSize', value: String(next.length) },
    ],
  });

  return {
    items: next,
    trace: {
      operationKey: 'stack-pop',
      label: `Pop → ${removed}`,
      summary: `Removed ${removed} from the top of the stack.`,
      output: String(removed),
      steps,
    },
  };
}

export function stackPeek(items: number[]): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  steps.push({
    id: 0,
    tag: 'START',
    title: 'Check empty state',
    explanation: `Inspect whether stack contains any elements (size: ${items.length}).`,
    snapshot: { kind: 'stack', items: [...items] },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    variables: [{ name: 'size', value: String(items.length) }],
  });

  if (items.length === 0) {
    steps.push({
      id: 1,
      tag: 'MISS',
      title: 'Empty stack',
      explanation: 'No element exists at top; return null / empty.',
      snapshot: { kind: 'stack', items: [] },
      lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
      variables: [{ name: 'return', value: 'None' }],
    });
    return {
      items: [],
      trace: {
        operationKey: 'stack-peek',
        label: 'Peek top',
        summary: 'Stack is empty.',
        error: 'Cannot peek an empty stack.',
        steps,
      },
    };
  }

  const topVal = items[items.length - 1];
  steps.push({
    id: 1,
    tag: 'FOUND',
    title: `Top element is ${topVal}`,
    explanation: `Read stack[${items.length - 1}] = ${topVal} without removing it.`,
    snapshot: { kind: 'stack', items: [...items], highlightIndex: items.length - 1, peekedValue: topVal },
    lines: { python: 4, javascript: 5, c: 5, cpp: 5 },
    variables: [
      { name: 'top', value: String(items.length - 1) },
      { name: 'return', value: String(topVal) },
    ],
  });

  return {
    items: [...items],
    trace: {
      operationKey: 'stack-peek',
      label: `Peek → ${topVal}`,
      summary: `Top value is ${topVal} (stack unchanged).`,
      output: String(topVal),
      steps,
    },
  };
}

// ---------- QUEUE ----------

export function queueEnqueue(items: number[], value: number): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  const cap = MAX_LINEAR_SIZE;

  steps.push({
    id: 0,
    tag: 'START',
    title: 'Check queue capacity',
    explanation: `Check if queue size (${items.length}) is below capacity (${cap}).`,
    snapshot: { kind: 'queue', items: [...items], highlightIndex: items.length > 0 ? items.length - 1 : null },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    variables: [
      { name: 'size', value: String(items.length) },
      { name: 'capacity', value: String(cap) },
      { name: 'value', value: String(value) },
    ],
  });

  if (items.length >= cap) {
    steps.push({
      id: 1,
      tag: 'MISS',
      title: 'Queue overflow',
      explanation: `Queue reached maximum capacity (${cap}). Cannot enqueue ${value}.`,
      snapshot: { kind: 'queue', items: [...items] },
      lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
      variables: [{ name: 'result', value: 'Overflow' }],
    });
    return {
      items: [...items],
      trace: {
        operationKey: 'queue-enqueue',
        label: `Enqueue ${value}`,
        summary: `Overflow: queue already holds ${cap} items.`,
        error: `Queue overflow: maximum capacity (${cap}) reached.`,
        steps,
      },
    };
  }

  const next = [...items, value];
  steps.push({
    id: 1,
    tag: 'INSERT',
    title: `Append ${value} at rear`,
    explanation: `Move rear pointer to index ${next.length - 1} and insert ${value}.`,
    snapshot: { kind: 'queue', items: [...next], actionIndex: next.length - 1 },
    lines: { python: 4, javascript: 5, c: 6, cpp: 5 },
    variables: [
      { name: 'front', value: '0' },
      { name: 'rear', value: String(next.length - 1) },
      { name: 'value', value: String(value) },
    ],
  });

  steps.push({
    id: 2,
    tag: 'DONE',
    title: 'Enqueue complete',
    explanation: `${value} is now at the back of the FIFO queue. Front remains ${next[0]}.`,
    snapshot: { kind: 'queue', items: [...next], highlightIndex: next.length - 1 },
    lines: { python: 5, javascript: 6, c: 8, cpp: 6 },
    variables: [
      { name: 'size', value: String(next.length) },
      { name: 'return', value: String(value) },
    ],
  });

  return {
    items: next,
    trace: {
      operationKey: 'queue-enqueue',
      label: `Enqueue ${value}`,
      summary: `Added ${value} at the rear of the queue.`,
      output: String(value),
      steps,
    },
  };
}

export function queueDequeue(items: number[]): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  steps.push({
    id: 0,
    tag: 'START',
    title: 'Check empty state',
    explanation: `Verify whether queue has elements to remove (size: ${items.length}).`,
    snapshot: { kind: 'queue', items: [...items], highlightIndex: items.length > 0 ? 0 : null },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    variables: [{ name: 'size', value: String(items.length) }],
  });

  if (items.length === 0) {
    steps.push({
      id: 1,
      tag: 'MISS',
      title: 'Queue underflow',
      explanation: 'Queue is empty; cannot dequeue.',
      snapshot: { kind: 'queue', items: [] },
      lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
      variables: [{ name: 'result', value: 'Underflow' }],
    });
    return {
      items: [],
      trace: {
        operationKey: 'queue-dequeue',
        label: 'Dequeue',
        summary: 'Underflow: queue is empty.',
        error: 'Queue underflow: cannot dequeue from an empty queue.',
        steps,
      },
    };
  }

  const removed = items[0];
  const next = items.slice(1);

  steps.push({
    id: 1,
    tag: 'DELETE',
    title: `Remove front (${removed})`,
    explanation: `Read and remove ${removed} from the front pointer (FIFO order).`,
    snapshot: { kind: 'queue', items: [...items], actionIndex: 0 },
    lines: { python: 4, javascript: 5, c: 5, cpp: 5 },
    variables: [
      { name: 'value', value: String(removed) },
      { name: 'remaining', value: String(next.length) },
    ],
  });

  steps.push({
    id: 2,
    tag: 'DONE',
    title: `Dequeued ${removed}`,
    explanation: next.length
      ? `Removed ${removed}. New front element is ${next[0]}.`
      : `Removed ${removed}. Queue is now empty.`,
    snapshot: { kind: 'queue', items: [...next], highlightIndex: next.length > 0 ? 0 : null },
    lines: { python: 5, javascript: 6, c: 8, cpp: 7 },
    variables: [
      { name: 'return', value: String(removed) },
      { name: 'size', value: String(next.length) },
    ],
  });

  return {
    items: next,
    trace: {
      operationKey: 'queue-dequeue',
      label: `Dequeue → ${removed}`,
      summary: `Removed ${removed} from the front of the queue.`,
      output: String(removed),
      steps,
    },
  };
}

export function queuePeek(items: number[]): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  steps.push({
    id: 0,
    tag: 'START',
    title: 'Check empty state',
    explanation: `Confirm queue has at least one item (size: ${items.length}).`,
    snapshot: { kind: 'queue', items: [...items] },
    lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
    variables: [{ name: 'size', value: String(items.length) }],
  });

  if (items.length === 0) {
    steps.push({
      id: 1,
      tag: 'MISS',
      title: 'Queue is empty',
      explanation: 'No element at the front pointer.',
      snapshot: { kind: 'queue', items: [] },
      lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
      variables: [{ name: 'return', value: 'None' }],
    });
    return {
      items: [],
      trace: {
        operationKey: 'queue-peek',
        label: 'Peek front',
        summary: 'Queue is empty.',
        error: 'Cannot peek an empty queue.',
        steps,
      },
    };
  }

  const frontVal = items[0];
  steps.push({
    id: 1,
    tag: 'FOUND',
    title: `Front element is ${frontVal}`,
    explanation: `Read queue[0] = ${frontVal} without dequeuing.`,
    snapshot: { kind: 'queue', items: [...items], highlightIndex: 0, peekedValue: frontVal },
    lines: { python: 4, javascript: 5, c: 5, cpp: 5 },
    variables: [
      { name: 'front', value: '0' },
      { name: 'return', value: String(frontVal) },
    ],
  });

  return {
    items: [...items],
    trace: {
      operationKey: 'queue-peek',
      label: `Front → ${frontVal}`,
      summary: `Front element is ${frontVal} (queue unchanged).`,
      output: String(frontVal),
      steps,
    },
  };
}

// ---------- SINGLY LINKED LIST ----------

export function llInsertHead(items: number[], value: number): { items: number[]; trace: OperationTrace } {
  if (items.length >= MAX_LINEAR_SIZE) {
    return {
      items: [...items],
      trace: {
        operationKey: 'll-insert-head',
        label: `Insert Head ${value}`,
        summary: `List limit (${MAX_LINEAR_SIZE}) reached.`,
        error: `Keep linked list within ${MAX_LINEAR_SIZE} nodes for readable pointers.`,
        steps: [
          {
            id: 0,
            tag: 'MISS',
            title: 'List size limit',
            explanation: `Limit of ${MAX_LINEAR_SIZE} nodes reached. Delete a node first.`,
            snapshot: { kind: 'linked-list', items: [...items] },
            lines: { python: 1, javascript: 1, c: 1, cpp: 1 },
            variables: [{ name: 'size', value: String(items.length) }],
          },
        ],
      },
    };
  }

  const next = [value, ...items];
  const steps: ExecutionStep[] = [
    {
      id: 0,
      tag: 'START',
      title: `Allocate node(${value})`,
      explanation: `Create a new node holding ${value}.`,
      snapshot: { kind: 'linked-list', items: [...items], newValue: value },
      lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
      variables: [
        { name: 'node.data', value: String(value) },
        { name: 'head', value: items.length ? String(items[0]) : 'NULL' },
      ],
    },
    {
      id: 1,
      tag: 'POINTER',
      title: 'Point node.next to old head',
      explanation: items.length
        ? `Set node.next to reference ${items[0]} so the rest of the list stays connected.`
        : 'List was empty, so node.next points to NULL.',
      snapshot: { kind: 'linked-list', items: [...next], currentIndex: 0, edgeHighlight: items.length ? [0, 1] : null },
      lines: { python: 3, javascript: 3, c: 4, cpp: 3 },
      variables: [
        { name: 'node.next', value: items.length ? String(items[0]) : 'NULL' },
      ],
    },
    {
      id: 2,
      tag: 'INSERT',
      title: 'Move head pointer',
      explanation: `Update head to point to ${value}. Insertion finished in O(1) time.`,
      snapshot: { kind: 'linked-list', items: [...next], highlightIndex: 0 },
      lines: { python: 4, javascript: 4, c: 5, cpp: 4 },
      variables: [
        { name: 'head', value: String(value) },
        { name: 'length', value: String(next.length) },
      ],
    },
  ];

  return {
    items: next,
    trace: {
      operationKey: 'll-insert-head',
      label: `Insert Head ${value}`,
      summary: `Inserted ${value} as the new head node.`,
      output: next.join(' → '),
      steps,
    },
  };
}

export function llInsertTail(items: number[], value: number): { items: number[]; trace: OperationTrace } {
  if (items.length >= MAX_LINEAR_SIZE) {
    return {
      items: [...items],
      trace: {
        operationKey: 'll-insert-tail',
        label: `Insert Tail ${value}`,
        summary: `List limit (${MAX_LINEAR_SIZE}) reached.`,
        error: `Keep linked list within ${MAX_LINEAR_SIZE} nodes for readable pointers.`,
        steps: [
          {
            id: 0,
            tag: 'MISS',
            title: 'List size limit',
            explanation: `Limit of ${MAX_LINEAR_SIZE} nodes reached. Delete a node first.`,
            snapshot: { kind: 'linked-list', items: [...items] },
            lines: { python: 1, javascript: 1, c: 1, cpp: 1 },
            variables: [{ name: 'size', value: String(items.length) }],
          },
        ],
      },
    };
  }

  const steps: ExecutionStep[] = [];
  if (items.length === 0) {
    steps.push({
      id: 0,
      tag: 'INSERT',
      title: 'Empty list becomes head',
      explanation: `head is NULL, so new node(${value}) becomes the head directly.`,
      snapshot: { kind: 'linked-list', items: [value], highlightIndex: 0 },
      lines: { python: 4, javascript: 3, c: 3, cpp: 3 },
      variables: [{ name: 'head', value: String(value) }],
    });
    return {
      items: [value],
      trace: {
        operationKey: 'll-insert-tail',
        label: `Insert Tail ${value}`,
        summary: `Inserted ${value} as the first node.`,
        steps,
      },
    };
  }

  steps.push({
    id: 0,
    tag: 'START',
    title: 'Start at head',
    explanation: `Begin walking from head (${items[0]}) to locate the tail node.`,
    snapshot: { kind: 'linked-list', items: [...items], currentIndex: 0, newValue: value },
    lines: { python: 5, javascript: 4, c: 4, cpp: 4 },
    variables: [
      { name: 'curr', value: String(items[0]) },
      { name: 'newNode', value: String(value) },
    ],
  });

  const visited: number[] = [];
  for (let i = 0; i < items.length - 1; i++) {
    visited.push(i);
    steps.push({
      id: steps.length,
      tag: 'POINTER',
      title: `Advance past ${items[i]}`,
      explanation: `${items[i]}.next points to ${items[i + 1]} (not NULL), so move curr forward.`,
      snapshot: {
        kind: 'linked-list',
        items: [...items],
        currentIndex: i + 1,
        visitedIndices: [...visited],
        edgeHighlight: [i, i + 1],
      },
      lines: { python: 7, javascript: 6, c: 6, cpp: 6 },
      variables: [
        { name: 'curr', value: String(items[i + 1]) },
        { name: 'index', value: String(i + 1) },
      ],
    });
  }

  const next = [...items, value];
  steps.push({
    id: steps.length,
    tag: 'INSERT',
    title: `Link tail to ${value}`,
    explanation: `Found tail node (${items[items.length - 1]}). Set curr.next = node(${value}).`,
    snapshot: {
      kind: 'linked-list',
      items: [...next],
      highlightIndex: next.length - 1,
      prevIndex: next.length - 2,
      edgeHighlight: [next.length - 2, next.length - 1],
    },
    lines: { python: 8, javascript: 8, c: 8, cpp: 8 },
    variables: [
      { name: 'tail.next', value: String(value) },
      { name: 'length', value: String(next.length) },
    ],
  });

  return {
    items: next,
    trace: {
      operationKey: 'll-insert-tail',
      label: `Insert Tail ${value}`,
      summary: `Traversed ${items.length} node(s) and appended ${value}.`,
      output: next.join(' → '),
      steps,
    },
  };
}

export function llInsertAt(items: number[], index: number, value: number): { items: number[]; trace: OperationTrace } {
  if (items.length >= MAX_LINEAR_SIZE) {
    return {
      items: [...items],
      trace: {
        operationKey: 'll-insert-at',
        label: `Insert ${value} at ${index}`,
        summary: `List limit (${MAX_LINEAR_SIZE}) reached.`,
        error: `Keep linked list within ${MAX_LINEAR_SIZE} nodes.`,
        steps: [
          {
            id: 0,
            tag: 'MISS',
            title: 'List size limit',
            explanation: `Limit of ${MAX_LINEAR_SIZE} nodes reached.`,
            snapshot: { kind: 'linked-list', items: [...items] },
            lines: { python: 1, javascript: 1, c: 1, cpp: 1 },
            variables: [{ name: 'size', value: String(items.length) }],
          },
        ],
      },
    };
  }

  if (index < 0 || index > items.length) {
    return {
      items: [...items],
      trace: {
        operationKey: 'll-insert-at',
        label: `Insert ${value} at ${index}`,
        summary: `Index ${index} out of bounds.`,
        error: `Index must be between 0 and ${items.length}.`,
        steps: [
          {
            id: 0,
            tag: 'MISS',
            title: 'Invalid index',
            explanation: `Valid insertion positions are 0 through ${items.length}.`,
            snapshot: { kind: 'linked-list', items: [...items] },
            lines: { python: 1, javascript: 1, c: 1, cpp: 1 },
            variables: [
              { name: 'index', value: String(index) },
              { name: 'maxValid', value: String(items.length) },
            ],
          },
        ],
      },
    };
  }

  if (index === 0) {
    const res = llInsertHead(items, value);
    return {
      items: res.items,
      trace: { ...res.trace, operationKey: 'll-insert-at', label: `Insert ${value} at 0` },
    };
  }

  const steps: ExecutionStep[] = [
    {
      id: 0,
      tag: 'START',
      title: 'Start at head',
      explanation: `Walk to predecessor index ${index - 1} before splicing ${value}.`,
      snapshot: { kind: 'linked-list', items: [...items], currentIndex: 0 },
      lines: { python: 4, javascript: 3, c: 3, cpp: 3 },
      variables: [
        { name: 'curr', value: String(items[0]) },
        { name: 'targetIdx', value: String(index) },
      ],
    },
  ];

  for (let i = 0; i < index - 1; i++) {
    steps.push({
      id: steps.length,
      tag: 'POINTER',
      title: `Step to index ${i + 1}`,
      explanation: `Advance curr from ${items[i]} to ${items[i + 1]}.`,
      snapshot: {
        kind: 'linked-list',
        items: [...items],
        currentIndex: i + 1,
        edgeHighlight: [i, i + 1],
      },
      lines: { python: 6, javascript: 5, c: 5, cpp: 5 },
      variables: [
        { name: 'i', value: String(i) },
        { name: 'curr', value: String(items[i + 1]) },
      ],
    });
  }

  const next = [...items.slice(0, index), value, ...items.slice(index)];
  steps.push({
    id: steps.length,
    tag: 'POINTER',
    title: 'Wire node.next',
    explanation:
      index < items.length
        ? `Set new node(${value}).next to ${items[index]}.`
        : `Set new node(${value}).next to NULL.`,
    snapshot: {
      kind: 'linked-list',
      items: [...next],
      currentIndex: index,
      edgeHighlight: index < items.length ? [index, index + 1] : null,
    },
    lines: { python: 8, javascript: 8, c: 8, cpp: 8 },
    variables: [
      { name: 'node', value: String(value) },
      { name: 'node.next', value: index < items.length ? String(items[index]) : 'NULL' },
    ],
  });

  steps.push({
    id: steps.length,
    tag: 'INSERT',
    title: `Splice ${value} at index ${index}`,
    explanation: `Set ${items[index - 1]}.next = node(${value}) to complete insertion.`,
    snapshot: {
      kind: 'linked-list',
      items: [...next],
      highlightIndex: index,
      prevIndex: index - 1,
      edgeHighlight: [index - 1, index],
    },
    lines: { python: 9, javascript: 9, c: 9, cpp: 9 },
    variables: [
      { name: 'curr.next', value: String(value) },
      { name: 'length', value: String(next.length) },
    ],
  });

  return {
    items: next,
    trace: {
      operationKey: 'll-insert-at',
      label: `Insert ${value} at ${index}`,
      summary: `Spliced ${value} into index ${index}.`,
      output: next.join(' → '),
      steps,
    },
  };
}

export function llDelete(items: number[], target: number): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  if (items.length === 0) {
    steps.push({
      id: 0,
      tag: 'MISS',
      title: 'Empty list',
      explanation: 'Nothing to delete because head is NULL.',
      snapshot: { kind: 'linked-list', items: [] },
      lines: { python: 3, javascript: 2, c: 2, cpp: 2 },
      variables: [{ name: 'head', value: 'NULL' }],
    });
    return {
      items: [],
      trace: {
        operationKey: 'll-delete',
        label: `Delete ${target}`,
        summary: 'List is empty.',
        error: 'Cannot delete from an empty linked list.',
        steps,
      },
    };
  }

  if (items[0] === target) {
    const next = items.slice(1);
    steps.push({
      id: 0,
      tag: 'DELETE',
      title: 'Delete head node',
      explanation: `head.value matches ${target}. Advance head to ${next.length ? next[0] : 'NULL'}.`,
      snapshot: { kind: 'linked-list', items: [...items], highlightIndex: 0 },
      lines: { python: 5, javascript: 3, c: 3, cpp: 3 },
      variables: [
        { name: 'target', value: String(target) },
        { name: 'newHead', value: next.length ? String(next[0]) : 'NULL' },
      ],
    });
    steps.push({
      id: 1,
      tag: 'DONE',
      title: 'Deletion complete',
      explanation: `${target} removed from head.`,
      snapshot: { kind: 'linked-list', items: [...next], highlightIndex: next.length ? 0 : null },
      lines: { python: 5, javascript: 3, c: 3, cpp: 3 },
      variables: [{ name: 'length', value: String(next.length) }],
    });
    return {
      items: next,
      trace: {
        operationKey: 'll-delete',
        label: `Delete ${target}`,
        summary: `Removed head node ${target}.`,
        steps,
      },
    };
  }

  steps.push({
    id: 0,
    tag: 'START',
    title: 'Scan for predecessor',
    explanation: `Start at head (${items[0]}) and check curr.next for ${target}.`,
    snapshot: { kind: 'linked-list', items: [...items], currentIndex: 0 },
    lines: { python: 6, javascript: 4, c: 4, cpp: 4 },
    variables: [
      { name: 'curr', value: String(items[0]) },
      { name: 'target', value: String(target) },
    ],
  });

  let idx = 0;
  while (idx + 1 < items.length && items[idx + 1] !== target) {
    steps.push({
      id: steps.length,
      tag: 'COMPARE',
      title: `${items[idx + 1]} ≠ ${target}`,
      explanation: `Next node is ${items[idx + 1]}, not ${target}. Advance curr.`,
      snapshot: {
        kind: 'linked-list',
        items: [...items],
        currentIndex: idx + 1,
        edgeHighlight: [idx, idx + 1],
      },
      lines: { python: 8, javascript: 6, c: 6, cpp: 6 },
      variables: [
        { name: 'curr', value: String(items[idx + 1]) },
        { name: 'target', value: String(target) },
      ],
    });
    idx++;
  }

  if (idx + 1 >= items.length) {
    steps.push({
      id: steps.length,
      tag: 'MISS',
      title: `${target} not found`,
      explanation: `Reached end of list without finding ${target}. List unchanged.`,
      snapshot: { kind: 'linked-list', items: [...items] },
      lines: { python: 11, javascript: 11, c: 11, cpp: 11 },
      variables: [
        { name: 'curr.next', value: 'NULL' },
        { name: 'found', value: 'false' },
      ],
    });
    return {
      items: [...items],
      trace: {
        operationKey: 'll-delete',
        label: `Delete ${target}`,
        summary: `Value ${target} was not in the list.`,
        error: `Value ${target} not found in the linked list.`,
        steps,
      },
    };
  }

  const next = [...items.slice(0, idx + 1), ...items.slice(idx + 2)];
  steps.push({
    id: steps.length,
    tag: 'DELETE',
    title: `Bypass node(${target})`,
    explanation: `Set ${items[idx]}.next to ${idx + 2 < items.length ? items[idx + 2] : 'NULL'}, unlinking ${target}.`,
    snapshot: { kind: 'linked-list', items: [...items], prevIndex: idx, highlightIndex: idx + 1 },
    lines: { python: 10, javascript: 9, c: 9, cpp: 9 },
    variables: [
      { name: 'curr', value: String(items[idx]) },
      { name: 'bypassed', value: String(target) },
    ],
  });

  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'Pointer re-linked',
    explanation: `Removed ${target}. List length is now ${next.length}.`,
    snapshot: {
      kind: 'linked-list',
      items: [...next],
      highlightIndex: idx < next.length ? idx : null,
      edgeHighlight: idx + 1 < next.length ? [idx, idx + 1] : null,
    },
    lines: { python: 11, javascript: 11, c: 11, cpp: 11 },
    variables: [{ name: 'length', value: String(next.length) }],
  });

  return {
    items: next,
    trace: {
      operationKey: 'll-delete',
      label: `Delete ${target}`,
      summary: `Removed ${target} and re-linked its predecessor.`,
      steps,
    },
  };
}

export function llSearch(items: number[], target: number): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [
    {
      id: 0,
      tag: 'START',
      title: 'Initialize curr at head',
      explanation: `Begin sequential search for ${target} from index 0.`,
      snapshot: { kind: 'linked-list', items: [...items], currentIndex: items.length ? 0 : null },
      lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
      variables: [
        { name: 'idx', value: '0' },
        { name: 'target', value: String(target) },
      ],
    },
  ];

  const visited: number[] = [];
  for (let i = 0; i < items.length; i++) {
    steps.push({
      id: steps.length,
      tag: 'COMPARE',
      title: `Compare ${items[i]} with ${target}`,
      explanation: `Inspect node at index ${i} (${items[i]}).`,
      snapshot: { kind: 'linked-list', items: [...items], currentIndex: i, visitedIndices: [...visited] },
      lines: { python: 5, javascript: 5, c: 5, cpp: 5 },
      comparisons: i + 1,
      variables: [
        { name: 'idx', value: String(i) },
        { name: 'curr.value', value: String(items[i]) },
        { name: 'target', value: String(target) },
      ],
    });
    if (items[i] === target) {
      steps.push({
        id: steps.length,
        tag: 'FOUND',
        title: `Found at index ${i}`,
        explanation: `Match found after ${i + 1} comparison${i === 0 ? '' : 's'}. Return ${i}.`,
        snapshot: { kind: 'linked-list', items: [...items], foundIndex: i, visitedIndices: [...visited] },
        lines: { python: 6, javascript: 6, c: 6, cpp: 6 },
        comparisons: i + 1,
        variables: [{ name: 'return', value: String(i) }],
      });
      return {
        items: [...items],
        trace: {
          operationKey: 'll-search',
          label: `Search ${target}`,
          summary: `Found ${target} at index ${i}.`,
          output: `Index ${i}`,
          steps,
        },
      };
    }
    visited.push(i);
    if (i + 1 < items.length) {
      steps.push({
        id: steps.length,
        tag: 'POINTER',
        title: 'Follow next pointer',
        explanation: `${items[i]} ≠ ${target}. Move curr to ${items[i + 1]}.`,
        snapshot: {
          kind: 'linked-list',
          items: [...items],
          currentIndex: i + 1,
          visitedIndices: [...visited],
          edgeHighlight: [i, i + 1],
        },
        lines: { python: 7, javascript: 8, c: 8, cpp: 8 },
        comparisons: i + 1,
        variables: [{ name: 'idx', value: String(i + 1) }],
      });
    }
  }

  steps.push({
    id: steps.length,
    tag: 'MISS',
    title: 'Not found',
    explanation: `Reached NULL without finding ${target}. Return -1.`,
    snapshot: { kind: 'linked-list', items: [...items], visitedIndices: [...visited] },
    lines: { python: 9, javascript: 11, c: 11, cpp: 11 },
    comparisons: items.length,
    variables: [{ name: 'return', value: '-1' }],
  });

  return {
    items: [...items],
    trace: {
      operationKey: 'll-search',
      label: `Search ${target}`,
      summary: `${target} was not found (${items.length} comparisons).`,
      output: '-1',
      steps,
    },
  };
}

export function llTraverse(items: number[]): { items: number[]; trace: OperationTrace } {
  const steps: ExecutionStep[] = [
    {
      id: 0,
      tag: 'START',
      title: 'Begin traversal',
      explanation: 'Initialize curr pointer at head.',
      snapshot: { kind: 'linked-list', items: [...items], currentIndex: items.length ? 0 : null },
      lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
      variables: [
        { name: 'curr', value: items.length ? String(items[0]) : 'NULL' },
        { name: 'visited', value: '[]' },
      ],
    },
  ];

  const visited: number[] = [];
  const out: number[] = [];
  for (let i = 0; i < items.length; i++) {
    visited.push(i);
    out.push(items[i]);
    steps.push({
      id: steps.length,
      tag: 'VISIT',
      title: `Visit node ${items[i]}`,
      explanation: `Append ${items[i]} to output and prepare to move to ${i + 1 < items.length ? items[i + 1] : 'NULL'}.`,
      snapshot: {
        kind: 'linked-list',
        items: [...items],
        currentIndex: i,
        visitedIndices: [...visited],
        edgeHighlight: i > 0 ? [i - 1, i] : null,
      },
      lines: { python: 5, javascript: 5, c: 4, cpp: 5 },
      variables: [
        { name: 'curr.value', value: String(items[i]) },
        { name: 'output', value: `[${out.join(', ')}]` },
      ],
    });
  }

  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'Traversal finished',
    explanation: `Visited all ${items.length} nodes: ${out.join(' → ') || 'empty'}.`,
    snapshot: { kind: 'linked-list', items: [...items], visitedIndices: [...visited] },
    lines: { python: 7, javascript: 8, c: 6, cpp: 8 },
    variables: [{ name: 'output', value: `[${out.join(', ')}]` }],
  });

  return {
    items: [...items],
    trace: {
      operationKey: 'll-traverse',
      label: 'Traverse list',
      summary: `Visited ${items.length} nodes.`,
      output: out.join(' → ') || 'Empty',
      steps,
    },
  };
}

// ---------- BINARY SEARCH TREE ----------

export function bstInsert(root: BSTNodeData | null, value: number): { root: BSTNodeData | null; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  const total = countBSTNodes(root);

  if (total >= MAX_BST_NODES) {
    return {
      root: cloneBST(root),
      trace: {
        operationKey: 'bst-insert',
        label: `Insert ${value}`,
        summary: `Tree limit (${MAX_BST_NODES} nodes) reached.`,
        error: `Keep the BST at most ${MAX_BST_NODES} nodes so all branches stay legible.`,
        steps: [
          {
            id: 0,
            tag: 'MISS',
            title: 'Tree capacity reached',
            explanation: 'Delete a node or reset the sample tree before adding more.',
            snapshot: { kind: 'bst', root: cloneBST(root) },
            lines: { python: 1, javascript: 1, c: 1, cpp: 1 },
            variables: [{ name: 'nodes', value: String(total) }],
          },
        ],
      },
    };
  }

  if (!root) {
    const newRoot: BSTNodeData = { value, left: null, right: null };
    steps.push({
      id: 0,
      tag: 'INSERT',
      title: `Create root ${value}`,
      explanation: `Tree is empty, so ${value} becomes the root node.`,
      snapshot: { kind: 'bst', root: cloneBST(newRoot), insertedValue: value },
      lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
      variables: [{ name: 'root', value: String(value) }],
    });
    return {
      root: newRoot,
      trace: {
        operationKey: 'bst-insert',
        label: `Insert ${value}`,
        summary: `Inserted ${value} as root node.`,
        steps,
      },
    };
  }

  let curr: BSTNodeData | null = root;
  const path: number[] = [];
  let comparisons = 0;

  while (curr) {
    path.push(curr.value);
    comparisons++;
    if (value === curr.value) {
      steps.push({
        id: steps.length,
        tag: 'MISS',
        title: `Duplicate value ${value}`,
        explanation: `${value} already exists in this BST. Duplicates are ignored to preserve strict ordering.`,
        snapshot: { kind: 'bst', root: cloneBST(root), foundValue: curr.value, pathValues: [...path] },
        lines: { python: 8, javascript: 10, c: 10, cpp: 10 },
        comparisons,
        variables: [
          { name: 'curr', value: String(curr.value) },
          { name: 'value', value: String(value) },
        ],
      });
      return {
        root: cloneBST(root),
        trace: {
          operationKey: 'bst-insert',
          label: `Insert ${value}`,
          summary: `${value} is already in the tree.`,
          error: `Value ${value} already exists in the BST.`,
          steps,
        },
      };
    }

    if (value < curr.value) {
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `${value} < ${curr.value} → go left`,
        explanation: `Because ${value} is smaller than ${curr.value}, descend into the left subtree.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: curr.value, pathValues: [...path] },
        lines: { python: 4, javascript: 5, c: 5, cpp: 5 },
        comparisons,
        variables: [
          { name: 'curr', value: String(curr.value) },
          { name: 'value', value: String(value) },
          { name: 'branch', value: 'left' },
        ],
      });
      curr = curr.left;
    } else {
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `${value} > ${curr.value} → go right`,
        explanation: `Because ${value} is larger than ${curr.value}, descend into the right subtree.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: curr.value, pathValues: [...path] },
        lines: { python: 6, javascript: 7, c: 7, cpp: 7 },
        comparisons,
        variables: [
          { name: 'curr', value: String(curr.value) },
          { name: 'value', value: String(value) },
          { name: 'branch', value: 'right' },
        ],
      });
      curr = curr.right;
    }
  }

  const nextRoot = insertBSTNodeRaw(cloneBST(root), value);
  steps.push({
    id: steps.length,
    tag: 'INSERT',
    title: `Insert leaf ${value}`,
    explanation: `Reached an empty child slot after ${comparisons} comparison${comparisons === 1 ? '' : 's'}. Attach ${value}.`,
    snapshot: { kind: 'bst', root: cloneBST(nextRoot), insertedValue: value, pathValues: [...path, value] },
    lines: { python: 3, javascript: 3, c: 3, cpp: 3 },
    comparisons,
    variables: [
      { name: 'inserted', value: String(value) },
      { name: 'parent', value: String(path[path.length - 1]) },
    ],
  });

  return {
    root: nextRoot,
    trace: {
      operationKey: 'bst-insert',
      label: `Insert ${value}`,
      summary: `Inserted ${value} after ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
      steps,
    },
  };
}

export function bstSearch(root: BSTNodeData | null, target: number): { root: BSTNodeData | null; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  let curr = root;
  const path: number[] = [];
  let comparisons = 0;

  while (curr) {
    path.push(curr.value);
    comparisons++;
    if (target === curr.value) {
      steps.push({
        id: steps.length,
        tag: 'FOUND',
        title: `Found ${target}`,
        explanation: `Matched ${target} in ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
        snapshot: { kind: 'bst', root: cloneBST(root), foundValue: curr.value, pathValues: [...path] },
        lines: { python: 5, javascript: 5, c: 5, cpp: 5 },
        comparisons,
        variables: [
          { name: 'curr', value: String(curr.value) },
          { name: 'result', value: 'FOUND' },
        ],
      });
      return {
        root: cloneBST(root),
        trace: {
          operationKey: 'bst-search',
          label: `Search ${target}`,
          summary: `Found ${target} in ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
          output: `Found (${comparisons} comparisons)`,
          steps,
        },
      };
    }

    if (target < curr.value) {
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `${target} < ${curr.value} → go left`,
        explanation: `Target is smaller than ${curr.value}; prune the entire right subtree.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: curr.value, pathValues: [...path] },
        lines: { python: 7, javascript: 7, c: 7, cpp: 7 },
        comparisons,
        variables: [
          { name: 'curr', value: String(curr.value) },
          { name: 'target', value: String(target) },
        ],
      });
      curr = curr.left;
    } else {
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `${target} > ${curr.value} → go right`,
        explanation: `Target is greater than ${curr.value}; prune the entire left subtree.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: curr.value, pathValues: [...path] },
        lines: { python: 9, javascript: 9, c: 9, cpp: 9 },
        comparisons,
        variables: [
          { name: 'curr', value: String(curr.value) },
          { name: 'target', value: String(target) },
        ],
      });
      curr = curr.right;
    }
  }

  steps.push({
    id: steps.length,
    tag: 'MISS',
    title: `${target} not found`,
    explanation: `Reached NULL branch after ${comparisons} comparison${comparisons === 1 ? '' : 's'}.`,
    snapshot: { kind: 'bst', root: cloneBST(root), pathValues: [...path] },
    lines: { python: 10, javascript: 12, c: 12, cpp: 12 },
    comparisons,
    variables: [{ name: 'return', value: 'NULL' }],
  });

  return {
    root: cloneBST(root),
    trace: {
      operationKey: 'bst-search',
      label: `Search ${target}`,
      summary: `${target} is not present in the BST.`,
      output: 'Not found',
      steps,
    },
  };
}

function findMinNode(node: BSTNodeData): BSTNodeData {
  let curr = node;
  while (curr.left) curr = curr.left;
  return curr;
}

function deleteBSTRaw(node: BSTNodeData | null, key: number): BSTNodeData | null {
  if (!node) return null;
  if (key < node.value) {
    return { ...node, left: deleteBSTRaw(node.left, key) };
  }
  if (key > node.value) {
    return { ...node, right: deleteBSTRaw(node.right, key) };
  }
  if (!node.left) return node.right;
  if (!node.right) return node.left;
  const succ = findMinNode(node.right);
  return {
    value: succ.value,
    left: node.left,
    right: deleteBSTRaw(node.right, succ.value),
  };
}

export function bstDelete(root: BSTNodeData | null, key: number): { root: BSTNodeData | null; trace: OperationTrace } {
  const steps: ExecutionStep[] = [];
  let curr = root;
  const path: number[] = [];

  while (curr && curr.value !== key) {
    path.push(curr.value);
    if (key < curr.value) {
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `${key} < ${curr.value} → search left`,
        explanation: `Descend left from ${curr.value} to locate ${key}.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: curr.value, pathValues: [...path] },
        lines: { python: 5, javascript: 4, c: 4, cpp: 4 },
        variables: [
          { name: 'node', value: String(curr.value) },
          { name: 'key', value: String(key) },
        ],
      });
      curr = curr.left;
    } else {
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `${key} > ${curr.value} → search right`,
        explanation: `Descend right from ${curr.value} to locate ${key}.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: curr.value, pathValues: [...path] },
        lines: { python: 7, javascript: 6, c: 6, cpp: 6 },
        variables: [
          { name: 'node', value: String(curr.value) },
          { name: 'key', value: String(key) },
        ],
      });
      curr = curr.right;
    }
  }

  if (!curr) {
    steps.push({
      id: steps.length,
      tag: 'MISS',
      title: `${key} not found`,
      explanation: `Could not find ${key} in the tree; no nodes removed.`,
      snapshot: { kind: 'bst', root: cloneBST(root), pathValues: [...path] },
      lines: { python: 3, javascript: 2, c: 2, cpp: 2 },
      variables: [{ name: 'key', value: String(key) }],
    });
    return {
      root: cloneBST(root),
      trace: {
        operationKey: 'bst-delete',
        label: `Delete ${key}`,
        summary: `Value ${key} not found.`,
        error: `Value ${key} is not in the BST.`,
        steps,
      },
    };
  }

  path.push(curr.value);
  if (!curr.left && !curr.right) {
    steps.push({
      id: steps.length,
      tag: 'DELETE',
      title: `Remove leaf node ${key}`,
      explanation: `${key} has no children, so simply detach it from its parent.`,
      snapshot: { kind: 'bst', root: cloneBST(root), deletedValue: key, pathValues: [...path] },
      lines: { python: 9, javascript: 8, c: 8, cpp: 8 },
      variables: [{ name: 'case', value: '0 children (leaf)' }],
    });
  } else if (!curr.left || !curr.right) {
    const childVal = (curr.left ?? curr.right)!.value;
    steps.push({
      id: steps.length,
      tag: 'DELETE',
      title: `Replace ${key} with child ${childVal}`,
      explanation: `${key} has one child (${childVal}). Promote ${childVal} into its place.`,
      snapshot: { kind: 'bst', root: cloneBST(root), deletedValue: key, activeValue: childVal, pathValues: [...path] },
      lines: { python: curr.left ? 10 : 9, javascript: curr.left ? 9 : 8, c: curr.left ? 9 : 8, cpp: curr.left ? 9 : 8 },
      variables: [
        { name: 'case', value: '1 child' },
        { name: 'promoted', value: String(childVal) },
      ],
    });
  } else {
    const succ = findMinNode(curr.right);
    steps.push({
      id: steps.length,
      tag: 'DELETE',
      title: `Inorder successor is ${succ.value}`,
      explanation: `${key} has two children. Replace it with ${succ.value} (minimum node in right subtree), then remove duplicate ${succ.value}.`,
      snapshot: { kind: 'bst', root: cloneBST(root), deletedValue: key, activeValue: succ.value, pathValues: [...path, succ.value] },
      lines: { python: 12, javascript: 11, c: 11, cpp: 11 },
      variables: [
        { name: 'case', value: '2 children' },
        { name: 'successor', value: String(succ.value) },
      ],
    });
  }

  const nextRoot = deleteBSTRaw(cloneBST(root), key);
  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: `Deletion of ${key} complete`,
    explanation: `BST ordering property preserved across all remaining ${countBSTNodes(nextRoot)} nodes.`,
    snapshot: { kind: 'bst', root: cloneBST(nextRoot) },
    lines: { python: 14, javascript: 14, c: 14, cpp: 14 },
    variables: [{ name: 'nodes', value: String(countBSTNodes(nextRoot)) }],
  });

  return {
    root: nextRoot,
    trace: {
      operationKey: 'bst-delete',
      label: `Delete ${key}`,
      summary: `Deleted ${key} while preserving BST ordering.`,
      steps,
    },
  };
}

export function bstTraverse(
  root: BSTNodeData | null,
  order: 'inorder' | 'preorder' | 'postorder',
): { root: BSTNodeData | null; trace: OperationTrace } {
  const opKey = `bst-${order}` as const;
  const labelMap = {
    inorder: 'Inorder Traversal',
    preorder: 'Preorder Traversal',
    postorder: 'Postorder Traversal',
  };
  const steps: ExecutionStep[] = [];
  const visited: number[] = [];

  if (!root) {
    steps.push({
      id: 0,
      tag: 'MISS',
      title: 'Empty tree',
      explanation: 'Nothing to traverse because root is NULL.',
      snapshot: { kind: 'bst', root: null, traversalOutput: [] },
      lines: { python: 3, javascript: 2, c: 2, cpp: 2 },
      variables: [{ name: 'output', value: '[]' }],
    });
    return {
      root: null,
      trace: {
        operationKey: opKey,
        label: labelMap[order],
        summary: 'Tree is empty.',
        steps,
      },
    };
  }

  const walk = (node: BSTNodeData | null) => {
    if (!node) return;
    if (order === 'preorder') {
      visited.push(node.value);
      steps.push({
        id: steps.length,
        tag: 'VISIT',
        title: `Visit ${node.value}`,
        explanation: `Preorder visits root before left and right subtrees.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: node.value, visitedValues: [...visited], traversalOutput: [...visited] },
        lines: { python: 4, javascript: 3, c: 3, cpp: 3 },
        variables: [
          { name: 'node', value: String(node.value) },
          { name: 'output', value: `[${visited.join(', ')}]` },
        ],
      });
    }
    walk(node.left);
    if (order === 'inorder') {
      visited.push(node.value);
      steps.push({
        id: steps.length,
        tag: 'VISIT',
        title: `Visit ${node.value}`,
        explanation: `Inorder visits ${node.value} after its left subtree, yielding ascending order.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: node.value, visitedValues: [...visited], traversalOutput: [...visited] },
        lines: { python: 5, javascript: 4, c: 4, cpp: 4 },
        variables: [
          { name: 'node', value: String(node.value) },
          { name: 'output', value: `[${visited.join(', ')}]` },
        ],
      });
    }
    walk(node.right);
    if (order === 'postorder') {
      visited.push(node.value);
      steps.push({
        id: steps.length,
        tag: 'VISIT',
        title: `Visit ${node.value}`,
        explanation: `Postorder visits ${node.value} only after both children finish.`,
        snapshot: { kind: 'bst', root: cloneBST(root), activeValue: node.value, visitedValues: [...visited], traversalOutput: [...visited] },
        lines: { python: 6, javascript: 5, c: 5, cpp: 5 },
        variables: [
          { name: 'node', value: String(node.value) },
          { name: 'output', value: `[${visited.join(', ')}]` },
        ],
      });
    }
  };

  walk(root);
  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'Traversal complete',
    explanation: `${labelMap[order]} result: ${visited.join(' → ')}.`,
    snapshot: { kind: 'bst', root: cloneBST(root), visitedValues: [...visited], traversalOutput: [...visited] },
    lines: {
      python: order === 'inorder' ? 6 : order === 'preorder' ? 6 : 6,
      javascript: 6,
      c: 5,
      cpp: 5,
    },
    variables: [{ name: 'output', value: `[${visited.join(', ')}]` }],
  });

  return {
    root: cloneBST(root),
    trace: {
      operationKey: opKey,
      label: labelMap[order],
      summary: visited.join(' → '),
      output: visited.join(' → '),
      steps,
    },
  };
}
