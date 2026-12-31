import test from 'node:test';
import assert from 'node:assert/strict';
import { CODE_LIBRARY } from './code-library.js';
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
} from './data-structures/structures.js';
import {
  binarySearchTrace,
  bubbleSortTrace,
  insertionSortTrace,
  linearSearchTrace,
  selectionSortTrace,
} from './algorithms/algorithms.js';
import {
  bfsTrace,
  buildPresetGraph,
  dfsTrace,
  dijkstraTrace,
  floydWarshallTrace,
  parseGraphEdges,
  primTrace,
} from './algorithms/graphs.js';
import { tokenizeLine } from './syntax-highlight.js';
import { CHALLENGES } from './challenges.js';
import { ALL_CONCEPT_KEYS, TOPIC_CONCEPTS } from './concepts.js';

const LANGS = ['python', 'javascript', 'c', 'cpp'];

function assertValidTraceLines(trace) {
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

test('graph edge parser validates syntax, weights, self-loops, and node limits', () => {
  assert.equal(parseGraphEdges('').ok, false);
  assert.equal(parseGraphEdges('A-A:3').ok, false);
  assert.equal(parseGraphEdges('A-B:0').ok, false);
  assert.equal(parseGraphEdges('BAD_EDGE').ok, false);
  assert.equal(parseGraphEdges('A-B, B-C, C-D, D-E, E-F, F-G').ok, false);

  const ok = parseGraphEdges('a-b:4, b-c:2, a-c');
  assert.equal(ok.ok, true);
  assert.deepEqual(ok.graph.nodes, ['A', 'B', 'C']);
  assert.equal(ok.graph.edges.length, 3);
  assert.equal(ok.graph.edges[2].weight, 1);
});

test('graph algorithms (DFS, BFS, Dijkstra, Prim, Floyd-Warshall) produce accurate results and valid multi-language lines', () => {
  const g = buildPresetGraph('balanced');

  const dfs = dfsTrace(g, 'A');
  assert.equal(dfs.output, 'A → B → C → D → E → F');
  assert.equal(dfs.steps[0].snapshot.structureKind, 'stack');
  assert.equal(dfs.steps[0].snapshot.methodOp, 'PUSH');
  assert.ok(dfs.steps.some((s) => s.snapshot.methodOp === 'POP'));
  assert.ok(dfs.steps.some((s) => s.snapshot.methodOp === 'SKIP'));
  assertValidTraceLines(dfs);

  const bfs = bfsTrace(g, 'A');
  assert.equal(bfs.output, 'A → B → C → D → E → F');
  assert.equal(bfs.steps[0].snapshot.structureKind, 'queue');
  assert.equal(bfs.steps[0].snapshot.methodOp, 'ENQUEUE');
  assert.ok(bfs.steps.some((s) => s.snapshot.methodOp === 'DEQUEUE'));
  assert.deepEqual(bfs.steps[bfs.steps.length - 1].snapshot.levelMap, {
    A: 0,
    B: 1,
    C: 1,
    D: 2,
    E: 2,
    F: 3,
  });
  assertValidTraceLines(bfs);

  const dijk = dijkstraTrace(g, 'A');
  assert.equal(dijk.output, 'A:0, B:3, C:2, D:8, E:10, F:13');
  assertValidTraceLines(dijk);

  const prim = primTrace(g, 'A');
  // MST edges: A-C(2), C-B(1), B-D(5), D-E(2), E-F(3) => total 13
  assert.equal(prim.output, 'Weight 13');
  assertValidTraceLines(prim);

  const compact = buildPresetGraph('compact');
  const fw = floydWarshallTrace(compact);
  // A->B(3), B->C(2), C->D(1) => shortest A->D is 6
  assert.equal(fw.output, 'A→D: 6');
  assertValidTraceLines(fw);
  const lastMatrix = fw.steps[fw.steps.length - 1].snapshot.matrix;
  assert.equal(lastMatrix[0][3], 6);
  assert.equal(lastMatrix[0][2], 5);
});

test('practice arena has unique valid challenges with at least 10 per topic', () => {
  const ids = new Set();
  const buckets = {
    stack: 0,
    queue: 0,
    'linked-list': 0,
    bst: 0,
    sorting: 0,
    searching: 0,
    graph: 0,
    complexity: 0,
  };

  for (const ch of CHALLENGES) {
    assert.ok(ch.id && !ids.has(ch.id), `Duplicate or missing challenge id: ${ch.id}`);
    ids.add(ch.id);
    assert.ok(ch.prompt && ch.explanation, `Missing prompt/explanation on ${ch.id}`);
    assert.ok(Array.isArray(ch.options) && ch.options.length === 4, `Expected 4 options on ${ch.id}`);
    assert.ok(
      Number.isInteger(ch.correctIndex) && ch.correctIndex >= 0 && ch.correctIndex < ch.options.length,
      `Invalid correctIndex on ${ch.id}`,
    );

    if (['bubble', 'selection', 'insertion'].includes(ch.topic)) buckets.sorting += 1;
    else if (['binary-search', 'linear-search'].includes(ch.topic)) buckets.searching += 1;
    else if (['dfs', 'bfs', 'dijkstra', 'prim', 'floyd-warshall'].includes(ch.topic)) buckets.graph += 1;
    else if (ch.topic in buckets) buckets[ch.topic] += 1;
    else assert.fail(`Unknown practice topic ${ch.topic} on ${ch.id}`);
  }

  for (const [topic, count] of Object.entries(buckets)) {
    assert.ok(count >= 10, `Expected at least 10 questions for ${topic}, found ${count}`);
  }
});

test('all 15 topics have complete theory, step-by-step working, and core concepts', () => {
  const required = [
    'stack',
    'queue',
    'linked-list',
    'bst',
    'bubble',
    'selection',
    'insertion',
    'linear',
    'binary',
    'dfs',
    'bfs',
    'dijkstra',
    'prim',
    'floyd-warshall',
    'complexity',
  ];
  assert.deepEqual(ALL_CONCEPT_KEYS.sort(), [...required].sort());
  for (const key of required) {
    const c = TOPIC_CONCEPTS[key];
    assert.ok(c.title && c.about && c.tagline, `Missing title/about/tagline on ${key}`);
    assert.ok(Array.isArray(c.working) && c.working.length >= 4, `Expected >=4 working steps on ${key}`);
    assert.ok(Array.isArray(c.concepts) && c.concepts.length >= 4, `Expected >=4 core concepts on ${key}`);
    assert.ok(c.complexity && c.complexity.space && c.complexity.note, `Missing complexity on ${key}`);
    assert.ok(Array.isArray(c.applications) && c.applications.length >= 3, `Expected >=3 applications on ${key}`);
    assert.ok(Array.isArray(c.strengths) && c.strengths.length >= 3, `Expected >=3 strengths on ${key}`);
    assert.ok(Array.isArray(c.limitations) && c.limitations.length >= 3, `Expected >=3 limitations on ${key}`);
    assert.ok(c.practiceFilter && c.visualize && c.visualize.page, `Missing navigation targets on ${key}`);
  }
});
