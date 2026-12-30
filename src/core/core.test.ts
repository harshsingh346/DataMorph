import test from 'node:test';
import assert from 'node:assert/strict';
import { CODE_LIBRARY } from './codeLibrary';
import {
  buildBSTFromValues,
  bstDelete,
  bstInsert,
  bstSearch,
  bstTraverse,
  llDelete,
  llInsertAt,
  llInsertHead,
  llInsertTail,
  llSearch,
  llTraverse,
  parseNumberInput,
  parseNumberList,
  queueDequeue,
  queueEnqueue,
  queuePeek,
  stackPeek,
  stackPop,
  stackPush,
} from './structures';
import {
  binarySearchTrace,
  bubbleSortTrace,
  insertionSortTrace,
  linearSearchTrace,
  selectionSortTrace,
} from './algorithms';
import { tokenizeLine } from './syntaxHighlight';
import type { Language, OperationTrace } from './types';

const LANGS: Language[] = ['python', 'javascript', 'c', 'cpp'];

function assertValidTraceLines(trace: OperationTrace) {
  const entry = CODE_LIBRARY[trace.operationKey];
  assert.ok(entry, `Missing CODE_LIBRARY entry for ${trace.operationKey}`);
  assert.ok(trace.steps.length > 0, `Trace ${trace.operationKey} must have at least 1 step`);

  for (const step of trace.steps) {
    for (const lang of LANGS) {
      const lineCount = entry.code[lang].split('\n').length;
      const line = step.lines[lang];
      assert.ok(
        Number.isInteger(line) && line >= 1 && line <= lineCount,
        `${trace.operationKey} step ${step.id} (${step.title}) has invalid ${lang} line ${line} (max ${lineCount})`,
      );
    }
  }
}

test('input validation rejects empty, non-integer, and out-of-range inputs', () => {
  assert.equal(parseNumberInput('').ok, false);
  assert.equal(parseNumberInput('abc').ok, false);
  assert.equal(parseNumberInput('3.14').ok, false);
  assert.equal(parseNumberInput('9999').ok, false);
  const ok = parseNumberInput('  42 ');
  assert.equal(ok.ok, true);
  if (ok.ok) assert.equal(ok.value, 42);

  assert.equal(parseNumberList('5').ok, false);
  assert.equal(parseNumberList('5, bad, 9').ok, false);
  const listOk = parseNumberList('34, 12, 5, 9');
  assert.equal(listOk.ok, true);
  if (listOk.ok) assert.deepEqual(listOk.values, [34, 12, 5, 9]);
});

test('stack LIFO operations and overflow/underflow checks', () => {
  const p1 = stackPush([], 10);
  assert.deepEqual(p1.items, [10]);
  assertValidTraceLines(p1.trace);

  const p2 = stackPush(p1.items, 20);
  assert.deepEqual(p2.items, [10, 20]);
  assertValidTraceLines(p2.trace);

  const pk = stackPeek(p2.items);
  assert.equal(pk.trace.output, '20');
  assertValidTraceLines(pk.trace);

  const pop1 = stackPop(p2.items);
  assert.deepEqual(pop1.items, [10]);
  assert.equal(pop1.trace.output, '20');
  assertValidTraceLines(pop1.trace);

  const emptyPop = stackPop([]);
  assert.ok(emptyPop.trace.error);
  assertValidTraceLines(emptyPop.trace);

  const fullStack = [1, 2, 3, 4, 5, 6, 7, 8];
  const overflow = stackPush(fullStack, 9);
  assert.ok(overflow.trace.error);
  assertValidTraceLines(overflow.trace);
});

test('queue FIFO operations and empty underflow check', () => {
  const q1 = queueEnqueue([], 5);
  const q2 = queueEnqueue(q1.items, 15);
  assert.deepEqual(q2.items, [5, 15]);
  assertValidTraceLines(q1.trace);
  assertValidTraceLines(q2.trace);

  const front = queuePeek(q2.items);
  assert.equal(front.trace.output, '5');
  assertValidTraceLines(front.trace);

  const dq = queueDequeue(q2.items);
  assert.deepEqual(dq.items, [15]);
  assert.equal(dq.trace.output, '5');
  assertValidTraceLines(dq.trace);

  const emptyDq = queueDequeue([]);
  assert.ok(emptyDq.trace.error);
  assertValidTraceLines(emptyDq.trace);
});

test('singly linked list insert, delete, search, and traverse', () => {
  const h = llInsertHead([20, 30], 10);
  assert.deepEqual(h.items, [10, 20, 30]);
  assertValidTraceLines(h.trace);

  const t = llInsertTail(h.items, 40);
  assert.deepEqual(t.items, [10, 20, 30, 40]);
  assertValidTraceLines(t.trace);

  const mid = llInsertAt(t.items, 2, 25);
  assert.deepEqual(mid.items, [10, 20, 25, 30, 40]);
  assertValidTraceLines(mid.trace);

  const sHit = llSearch(mid.items, 25);
  assert.equal(sHit.trace.output, 'Index 2');
  assertValidTraceLines(sHit.trace);

  const sMiss = llSearch(mid.items, 99);
  assert.equal(sMiss.trace.output, '-1');
  assertValidTraceLines(sMiss.trace);

  const del = llDelete(mid.items, 25);
  assert.deepEqual(del.items, [10, 20, 30, 40]);
  assertValidTraceLines(del.trace);

  const trav = llTraverse(del.items);
  assert.equal(trav.trace.output, '10 → 20 → 30 → 40');
  assertValidTraceLines(trav.trace);
});

test('binary search tree insert, search, delete, and traversals', () => {
  const root = buildBSTFromValues([50, 30, 70, 20, 40, 60, 80]);
  const ins = bstInsert(root, 65);
  assertValidTraceLines(ins.trace);

  const dup = bstInsert(root, 50);
  assert.ok(dup.trace.error);
  assertValidTraceLines(dup.trace);

  const hit = bstSearch(ins.root, 65);
  assert.ok(hit.trace.output?.startsWith('Found'));
  assertValidTraceLines(hit.trace);

  const miss = bstSearch(ins.root, 999);
  assert.equal(miss.trace.output, 'Not found');
  assertValidTraceLines(miss.trace);

  const inorder = bstTraverse(root, 'inorder');
  assert.equal(inorder.trace.output, '20 → 30 → 40 → 50 → 60 → 70 → 80');
  assertValidTraceLines(inorder.trace);

  const preorder = bstTraverse(root, 'preorder');
  assert.equal(preorder.trace.output, '50 → 30 → 20 → 40 → 70 → 60 → 80');
  assertValidTraceLines(preorder.trace);

  const postorder = bstTraverse(root, 'postorder');
  assert.equal(postorder.trace.output, '20 → 40 → 30 → 60 → 80 → 70 → 50');
  assertValidTraceLines(postorder.trace);

  // Two-child root deletion keeps inorder sorted
  const delRoot = bstDelete(root, 50);
  assertValidTraceLines(delRoot.trace);
  const afterDelInorder = bstTraverse(delRoot.root, 'inorder');
  assert.equal(afterDelInorder.trace.output, '20 → 30 → 40 → 60 → 70 → 80');
});

test('sorting and searching algorithms produce accurate results and valid multi-language lines', () => {
  const input = [42, 17, 8, 91, 23, 5];
  const expected = '5, 8, 17, 23, 42, 91';

  const bubble = bubbleSortTrace(input);
  assert.equal(bubble.output, expected);
  assertValidTraceLines(bubble);

  const selection = selectionSortTrace(input);
  assert.equal(selection.output, expected);
  assertValidTraceLines(selection);

  const insertion = insertionSortTrace(input);
  assert.equal(insertion.output, expected);
  assertValidTraceLines(insertion);

  const linearHit = linearSearchTrace(input, 23);
  assert.equal(linearHit.output, 'Index 4');
  assertValidTraceLines(linearHit);

  const linearMiss = linearSearchTrace(input, 100);
  assert.equal(linearMiss.output, '-1');
  assertValidTraceLines(linearMiss);

  const binHit = binarySearchTrace(input, 23);
  assert.equal(binHit.output, 'Index 3');
  assertValidTraceLines(binHit);

  const binMiss = binarySearchTrace(input, 100);
  assert.equal(binMiss.output, '-1');
  assertValidTraceLines(binMiss);
});

test('syntax tokenizer handles comments, keywords, numbers, and strings safely', () => {
  const pyTokens = tokenizeLine('def push(stack, value): # add item', 'python');
  assert.equal(pyTokens[0].type, 'keyword');
  assert.equal(pyTokens[pyTokens.length - 1].type, 'comment');

  const cppTokens = tokenizeLine('vector<int> arr = {1, 2}; // init', 'cpp');
  assert.ok(cppTokens.some((t) => t.type === 'type' && t.value === 'vector'));
  assert.ok(cppTokens.some((t) => t.type === 'number' && t.value === '1'));
  assert.ok(cppTokens.some((t) => t.type === 'comment'));
});
