// DataMorph — Pure HTML5, CSS3, and Vanilla JavaScript Application Controller

import { ALL_CODE_KEYS, CODE_LIBRARY } from './code-library.js';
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
  GRAPH_PRESETS,
  bfsTrace,
  buildPresetGraph,
  dfsTrace,
  dijkstraTrace,
  floydWarshallTrace,
  parseGraphEdges,
  primTrace,
} from './algorithms/graphs.js';
import { CHALLENGES } from './challenges.js';
import { ALL_CONCEPT_KEYS, CONCEPT_CATEGORIES, TOPIC_CONCEPTS } from './concepts.js';
import {
  createInitialState,
  formatRelativeTime,
  loadLearningState,
  recordChallengeAnswer,
  recordOperation,
  saveExperimentRecord,
  saveLearningState,
} from './storage.js';
import { escapeHtml, highlightLineHtml } from './syntax-highlight.js';
import {
  ICONS,
  LANG_LIST,
  renderArrayBars,
  renderCodePanel,
  renderComplexityChart,
  renderGraph,
  renderLinkedList,
  renderStructureSnapshot,
  renderTimeTravelBar,
} from './visualizers/renderers.js';

// ---------- CONSTANTS ----------
const TOTAL_TOPICS = 7;
const TOPIC_LABELS = {
  stack: 'Stack',
  queue: 'Queue',
  'linked-list': 'Linked List',
  bst: 'Binary Search Tree',
  sorting: 'Sorting',
  searching: 'Searching',
  graph: 'Graphs',
};

const DASHBOARD_TOPICS = [
  { key: 'stack', title: 'Stack', meta: 'LIFO · O(1)', desc: 'Push, pop, and peek with live top-pointer tracking and overflow checks.', icon: ICONS.layers, action: () => navigate('explorer', { structure: 'stack' }) },
  { key: 'queue', title: 'Queue', meta: 'FIFO · O(1)', desc: 'Watch front and rear pointers advance as items enter and leave the queue.', icon: ICONS.listOrdered, action: () => navigate('explorer', { structure: 'queue' }) },
  { key: 'linked-list', title: 'Linked List', meta: 'Pointers · O(n)', desc: 'Insert at head, tail, or index, delete by value, and follow every next arrow.', icon: ICONS.share2, action: () => navigate('explorer', { structure: 'linked-list' }) },
  { key: 'bst', title: 'Binary Search Tree', meta: 'Hierarchical · O(log n)', desc: 'Insert, search, delete two-child nodes, and run inorder, preorder, or postorder.', icon: ICONS.gitBranch, action: () => navigate('explorer', { structure: 'bst' }) },
  { key: 'sorting', title: 'Sorting Algorithms', meta: 'Bubble · Selection · Insertion', desc: 'Compare animated bar swaps, pass markers, and exact loop highlights side by side.', icon: ICONS.barChart, action: () => navigate('algorithms', { algo: 'bubble' }) },
  { key: 'searching', title: 'Searching Algorithms', meta: 'Linear · Binary', desc: 'Contrast sequential scanning with binary search halving the active interval.', icon: ICONS.searchLg, action: () => navigate('algorithms', { algo: 'binary' }) },
  { key: 'graph', title: 'Graph Algorithms', meta: 'DFS · BFS · Dijkstra · Prim · Floyd–Warshall', desc: 'Trace traversals, shortest paths, Minimum Spanning Trees, and live all-pairs distance matrices.', icon: ICONS.network, action: () => navigate('algorithms', { algo: 'dfs' }) },
];

const HERO_PREVIEW_LIST = [12, 24, 38, 51, 64];
const HERO_PREVIEW_LINES = { python: [4, 5, 5, 5, 5, 5], javascript: [4, 5, 5, 5, 5, 5], c: [4, 5, 5, 5, 5, 5], cpp: [4, 5, 5, 5, 5, 5] };
const HERO_PREVIEW_CODE = {
  python: `def search(head, target):
    curr = head
    idx = 0
    while curr is not None:
        if curr.value == target:
            return idx`,
  javascript: `function search(head, target) {
  let curr = head;
  let idx = 0;
  while (curr !== null) {
    if (curr.value === target) {
      return idx;`,
  c: `int search(Node* head, int target) {
    Node* curr = head;
    int idx = 0;
    while (curr != NULL) {
        if (curr->data == target)
            return idx;`,
  cpp: `int search(Node* head, int target) {
    Node* curr = head;
    int idx = 0;
    while (curr != nullptr) {
        if (curr->data == target)
            return idx;`,
};

const DEFAULT_STACK = [14, 28, 42];
const DEFAULT_QUEUE = [12, 25, 38, 51];
const DEFAULT_LL = [10, 22, 35, 48];
const DEFAULT_BST_VALUES = [50, 30, 70, 20, 40, 60, 80];
const DEFAULT_SORT_DATA = [42, 17, 68, 23, 9, 55, 31];
const DEFAULT_SEARCH_DATA = [7, 14, 23, 35, 48, 62, 79, 91];

const ALGO_OPTIONS = [
  { id: 'bubble', label: 'Bubble Sort', mode: 'sorting' },
  { id: 'selection', label: 'Selection Sort', mode: 'sorting' },
  { id: 'insertion', label: 'Insertion Sort', mode: 'sorting' },
  { id: 'linear', label: 'Linear Search', mode: 'searching' },
  { id: 'binary', label: 'Binary Search', mode: 'searching' },
  { id: 'dfs', label: 'DFS (Stack)', mode: 'graph' },
  { id: 'bfs', label: 'BFS (Queue)', mode: 'graph' },
  { id: 'dijkstra', label: 'Dijkstra', mode: 'graph' },
  { id: 'prim', label: "Prim's MST", mode: 'graph' },
  { id: 'floyd-warshall', label: 'Floyd–Warshall', mode: 'graph' },
];

const ALGO_MODES = [
  { id: 'sorting', label: 'Sorting', defaultAlgo: 'bubble' },
  { id: 'searching', label: 'Searching', defaultAlgo: 'binary' },
  { id: 'graph', label: 'Graphs', defaultAlgo: 'dfs' },
];

const LAB_GROUPS = [
  { id: 'all', label: 'All Topics' },
  { id: 'stack', label: 'Stack' },
  { id: 'queue', label: 'Queue' },
  { id: 'linked-list', label: 'Linked List' },
  { id: 'bst', label: 'BST' },
  { id: 'sorting', label: 'Sorting' },
  { id: 'searching', label: 'Searching' },
  { id: 'graph', label: 'Graphs' },
];

const QUIZ_FILTERS = [
  { id: 'all', label: 'All Challenges' },
  { id: 'stack', label: 'Stack' },
  { id: 'queue', label: 'Queue' },
  { id: 'linked-list', label: 'Linked List' },
  { id: 'bst', label: 'BST' },
  { id: 'sorting', label: 'Sorting' },
  { id: 'searching', label: 'Searching' },
  { id: 'graph', label: 'Graphs' },
  { id: 'complexity', label: 'Complexity' },
];

// ---------- APP STATE ----------
let learning = loadLearningState();
let currentPage = 'dashboard';
let mobileMenuOpen = false;
let playbackTimer = null;
let heroTimer = null;
let saveToastTimer = null;
let heroStep = 0;

// Shared code & Time-Travel state
let showPseudo = false;
let speedMs = 750;
let isPlaying = false;
let savedJustNow = false;

// Explorer state
const explorer = {
  structure: 'stack',
  stackItems: [...DEFAULT_STACK],
  queueItems: [...DEFAULT_QUEUE],
  llItems: [...DEFAULT_LL],
  bstRoot: buildBSTFromValues(DEFAULT_BST_VALUES),
  valueInput: '55',
  indexInput: '2',
  error: null,
  trace: stackPush(DEFAULT_STACK, 55).trace,
  stepIndex: 0,
};
// Keep initial stack consistent with initial trace preview
explorer.stackItems = [14, 28, 42, 55];
explorer.stepIndex = explorer.trace.steps.length - 1;

// Algorithms state
const algoState = {
  selected: 'bubble',
  datasetInput: DEFAULT_SORT_DATA.join(', '),
  targetInput: '48',
  graphPreset: 'balanced',
  graphEdgesInput: GRAPH_PRESETS.balanced.edgeText,
  graphStartNode: 'A',
  graphData: buildPresetGraph('balanced'),
  error: null,
  trace: bubbleSortTrace(DEFAULT_SORT_DATA),
  stepIndex: 0,
};

// Code Lab state
const labState = {
  groupFilter: 'all',
  selectedKey: 'stack-push',
  compareLang: learning.preferredLanguage === 'javascript' ? 'cpp' : 'javascript',
  sampleN: 16,
};

// Practice state
const practiceState = {
  filter: 'all',
};

// Concepts state
const conceptsState = {
  category: 'all',
  selectedId: 'stack',
};

// History state
const historyState = {
  confirmClear: false,
  replayRecord: null,
  replayStep: 0,
};

// ---------- HELPERS ----------
const appEl = document.getElementById('app');

function stopPlayback() {
  if (playbackTimer !== null) {
    clearInterval(playbackTimer);
    playbackTimer = null;
  }
  isPlaying = false;
}

function stopHeroTimer() {
  if (heroTimer !== null) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function clearSaveToastTimer() {
  if (saveToastTimer !== null) {
    clearTimeout(saveToastTimer);
    saveToastTimer = null;
  }
}

function startHeroTimer() {
  stopHeroTimer();
  heroTimer = setInterval(() => {
    if (currentPage !== 'dashboard') {
      stopHeroTimer();
      return;
    }
    heroStep = (heroStep + 1) % 6;
    const previewContainer = document.getElementById('hero-preview-live');
    if (previewContainer) {
      previewContainer.innerHTML = renderHeroPreviewInner();
    }
  }, 1800);
}

function startPlayback() {
  stopPlayback();
  const active = getActiveTraceAndIndex();
  if (!active || active.trace.steps.length <= 1) return;
  if (active.stepIndex >= active.trace.steps.length - 1) {
    setActiveStepIndex(0);
  }
  isPlaying = true;
  renderActiveTraceSection();
  playbackTimer = setInterval(() => {
    const cur = getActiveTraceAndIndex();
    if (!cur) {
      stopPlayback();
      return;
    }
    if (cur.stepIndex >= cur.trace.steps.length - 1) {
      stopPlayback();
      renderActiveTraceSection();
      return;
    }
    setActiveStepIndex(cur.stepIndex + 1);
    renderActiveTraceSection();
  }, speedMs);
}

function getActiveTraceAndIndex() {
  if (currentPage === 'explorer') return { trace: explorer.trace, stepIndex: explorer.stepIndex };
  if (currentPage === 'algorithms') return { trace: algoState.trace, stepIndex: algoState.stepIndex };
  if (currentPage === 'history' && historyState.replayRecord) {
    return {
      trace: { operationKey: historyState.replayRecord.operationKey, steps: historyState.replayRecord.steps },
      stepIndex: historyState.replayStep,
    };
  }
  return null;
}

function setActiveStepIndex(idx) {
  if (currentPage === 'explorer') explorer.stepIndex = idx;
  else if (currentPage === 'algorithms') algoState.stepIndex = idx;
  else if (currentPage === 'history' && historyState.replayRecord) historyState.replayStep = idx;
}

function updateLearning(next) {
  learning = next;
  saveLearningState(learning);
}

function setLanguage(lang) {
  updateLearning({ ...learning, preferredLanguage: lang });
  showPseudo = false;
  if (currentPage === 'dashboard') {
    const el = document.getElementById('hero-preview-live');
    if (el) el.innerHTML = renderHeroPreviewInner();
    document.querySelectorAll('[data-action="set-lang"]').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    return;
  }
  renderPage();
}

function syncNavUI() {
  document.querySelectorAll('[data-nav]').forEach((el) => {
    if (el.classList.contains('nav-link') || el.classList.contains('btn-history') || el.classList.contains('mobile-nav-link')) {
      el.classList.toggle('active', el.dataset.nav === currentPage);
    }
  });
}

function setMobileMenu(open) {
  mobileMenuOpen = open;
  const mobileNav = document.getElementById('mobile-nav');
  const btn = document.getElementById('mobile-menu-btn');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');
  mobileNav?.classList.toggle('hidden', !open);
  iconMenu?.classList.toggle('hidden', open);
  iconClose?.classList.toggle('hidden', !open);
  btn?.setAttribute('aria-expanded', String(open));
  btn?.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

function navigate(page, opts = {}) {
  stopPlayback();
  stopHeroTimer();
  clearSaveToastTimer();
  savedJustNow = false;
  historyState.confirmClear = false;
  currentPage = page;
  setMobileMenu(false);

  if (page === 'explorer' && opts.structure) {
    switchExplorerStructure(opts.structure, false);
  }
  if (page === 'algorithms' && opts.algo) {
    switchAlgorithm(opts.algo, false);
  }
  if (page === 'concepts' && opts.topic && TOPIC_CONCEPTS[opts.topic]) {
    conceptsState.selectedId = opts.topic;
    conceptsState.category = 'all';
  }
  if (page === 'practice' && opts.filter) {
    practiceState.filter = opts.filter;
  }

  syncNavUI();
  renderPage();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

// ---------- PAGE RENDERERS ----------

function renderHeroPreviewInner() {
  const isFound = heroStep === 4;
  const isDone = heroStep === 5;
  const snapshot = {
    kind: 'linked-list',
    items: HERO_PREVIEW_LIST,
    currentIndex: isDone ? null : Math.min(heroStep, 3),
    foundIndex: isFound ? 3 : null,
    visitedIndices: Array.from({ length: Math.min(heroStep, 3) }, (_, i) => i),
    edgeHighlight: heroStep > 0 && heroStep < 4 ? [heroStep - 1, heroStep] : null,
  };
  const lang = learning.preferredLanguage;
  const codeLines = HERO_PREVIEW_CODE[lang].split('\n');
  const activeLine = HERO_PREVIEW_LINES[lang][heroStep];

  return `
    <div class="preview-header">
      <span class="mono">ll_search(head, 51)</span>
      <span style="color:var(--sky-text);font-weight:500;">${isDone ? 'Found at index 3' : `Step ${heroStep + 1} / 6`}</span>
    </div>
    <div class="preview-stage">
      ${renderLinkedList(snapshot)}
    </div>
    <div class="preview-code">
      ${codeLines.map((line, i) => `<div class="preview-code-line ${i + 1 === activeLine ? 'active' : ''}"><span class="preview-line-num">${i + 1}</span><span>${highlightLineHtml(line, lang)}</span></div>`).join('')}
    </div>
  `;
}

function renderDashboard() {
  const solvedCount = Object.values(learning.completedChallenges).filter((c) => c.correct).length;
  const langTabs = LANG_LIST.map((l) => `
    <button type="button" role="tab" aria-selected="${learning.preferredLanguage === l.id}" class="tab-btn tab-btn-subtle ${learning.preferredLanguage === l.id ? 'active' : ''}" data-action="set-lang" data-lang="${l.id}">
      ${l.label}
    </button>
  `).join('');

  const topicsHtml = DASHBOARD_TOPICS.map((t) => `
    <button type="button" class="topic-card" data-topic-nav="${t.key}">
      <div class="topic-card-top">
        ${t.icon}
        <span class="topic-card-arrow">${ICONS.arrowRight}</span>
      </div>
      <div>
        <h3>${escapeHtml(t.title)}</h3>
        <div class="topic-meta mono">${escapeHtml(t.meta)}</div>
      </div>
      <p>${escapeHtml(t.desc)}</p>
    </button>
  `).join('');

  const activityHtml = learning.recentActivity.length === 0
    ? `
      <div class="card card-pad" style="font-size:0.875rem;color:var(--text-muted);">
        Your operations, saved Time-Travel traces, and quiz results will appear here automatically.
        <div style="margin-top:10px;">
          <button type="button" class="btn-link" data-nav="explorer">Run your first stack operation ${ICONS.arrowRight}</button>
        </div>
      </div>
    `
    : `
      <ul class="activity-list">
        ${learning.recentActivity.slice(0, 5).map((item) => `
          <li>
            <div>
              <strong style="color:var(--text);font-weight:500;">${escapeHtml(item.title)}</strong>
              <span style="color:var(--text-muted);margin-left:8px;font-size:0.75rem;">${escapeHtml(item.detail)}</span>
            </div>
            <span class="mono tabular" style="color:var(--text-dim);font-size:0.75rem;">${formatRelativeTime(item.timestamp)}</span>
          </li>
        `).join('')}
      </ul>
    `;

  return `
    <div class="container page-wrap page-wrap-lg">
      <section class="hero-grid">
        <div class="hero-copy">
          <h1 class="hero-title">See every pointer move as code runs.</h1>
          <p class="hero-desc">
            DataMorph pairs animated data structures and algorithms with live step-by-step execution in Python, JavaScript, C, and C++. Rewind any operation with the Time-Travel Visualizer.
          </p>
          <div class="hero-actions">
            <button type="button" class="btn btn-primary btn-lg" data-nav="explorer">Open Explorer ${ICONS.arrowRight}</button>
            <button type="button" class="btn btn-secondary btn-lg" data-nav="algorithms">Launch Algorithm Studio</button>
          </div>
          <div class="meta-line">
            <span style="color:var(--text-secondary);font-weight:500;">Live code sync:</span>
            <div class="tab-group tab-group-dark" role="tablist" aria-label="Preferred language">${langTabs}</div>
          </div>
        </div>

        <div id="hero-preview-live" class="card preview-card">${renderHeroPreviewInner()}</div>
      </section>

      <section class="card stats-strip" aria-label="Learning progress summary">
        <div class="stat-cell">
          <div class="stat-label">Topics explored</div>
          <div class="stat-value tabular">${learning.exploredTopics.length} / ${TOTAL_TOPICS}</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">Operations visualized</div>
          <div class="stat-value tabular">${learning.totalOperationsRun}</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">Challenges solved</div>
          <div class="stat-value tabular">${solvedCount} / ${CHALLENGES.length}</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">Saved traces</div>
          <div class="stat-value tabular">${learning.savedExperiments.length}</div>
        </div>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">Choose a visualizer</h2>
            <p class="section-sub">Start with linear structures, pointer-based trees, sorting, searching, or weighted graphs.</p>
          </div>
          <button type="button" class="btn-link" data-nav="codelab">Compare code &amp; Big-O ${ICONS.arrowRight}</button>
        </div>
        <div class="topic-grid">${topicsHtml}</div>
      </section>

      <section class="bottom-split">
        <div style="display:flex;flex-direction:column;justify-content:center;gap:14px;">
          <h2 class="section-title">Test your intuition in Practice Arena</h2>
          <p class="section-sub" style="line-height:1.6;">
            Predict outputs, trace pointer updates, and verify time complexities across ${CHALLENGES.length} curated questions with instant explanations saved in your browser.
          </p>
          <div>
            <button type="button" class="btn btn-secondary" data-nav="practice">Start Practice Challenges ${ICONS.arrowRight}</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <h3 style="font-size:1.125rem;font-weight:600;">Recent Activity</h3>
            <button type="button" class="btn-link" style="font-size:0.75rem;" data-nav="history">View all history</button>
          </div>
          ${activityHtml}
        </div>
      </section>
    </div>
  `;
}

function renderExplorer() {
  const tabs = [
    { id: 'stack', label: 'Stack' },
    { id: 'queue', label: 'Queue' },
    { id: 'linked-list', label: 'Linked List' },
    { id: 'bst', label: 'Binary Search Tree' },
  ].map((t) => `
    <button type="button" role="tab" aria-selected="${explorer.structure === t.id}" class="tab-btn ${explorer.structure === t.id ? 'active' : ''}" data-action="exp-struct" data-struct="${t.id}">
      ${t.label}
    </button>
  `).join('');

  const indexField = explorer.structure === 'linked-list'
    ? `
      <div class="field">
        <label for="ds-index-input">Index</label>
        <input id="ds-index-input" type="text" inputmode="numeric" value="${escapeHtml(explorer.indexInput)}" class="input input-mono input-xs" placeholder="0" />
      </div>
    `
    : '';

  let opButtons = '';
  if (explorer.structure === 'stack') {
    opButtons = `
      <button type="button" class="btn btn-primary" data-action="exp-op" data-op="stack-push">${ICONS.plusCircle} Push</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="stack-pop">Pop</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="stack-peek">Peek</button>
    `;
  } else if (explorer.structure === 'queue') {
    opButtons = `
      <button type="button" class="btn btn-primary" data-action="exp-op" data-op="queue-enqueue">${ICONS.plusCircle} Enqueue</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="queue-dequeue">Dequeue</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="queue-peek">Front Peek</button>
    `;
  } else if (explorer.structure === 'linked-list') {
    opButtons = `
      <button type="button" class="btn btn-primary" data-action="exp-op" data-op="ll-insert-head">Insert Head</button>
      <button type="button" class="btn btn-secondary" data-action="exp-op" data-op="ll-insert-tail">Insert Tail</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="ll-insert-at">Insert at Index</button>
      <button type="button" class="btn btn-danger" data-action="exp-op" data-op="ll-delete">Delete</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="ll-search">${ICONS.search} Search</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="ll-traverse">${ICONS.compass} Traverse</button>
    `;
  } else {
    opButtons = `
      <button type="button" class="btn btn-primary" data-action="exp-op" data-op="bst-insert">Insert Node</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="bst-search">${ICONS.search} Search</button>
      <button type="button" class="btn btn-danger" data-action="exp-op" data-op="bst-delete">Delete</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="bst-inorder">Inorder</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="bst-preorder">Preorder</button>
      <button type="button" class="btn btn-outline" data-action="exp-op" data-op="bst-postorder">Postorder</button>
    `;
  }

  return `
    <div class="container page-wrap">
      <div class="page-head">
        <div>
          <h1 class="page-title">Data Structure Explorer</h1>
          <p class="page-desc">Run interactive operations and step through live code execution in four languages.</p>
        </div>
        <div class="tab-group" role="tablist" aria-label="Choose data structure">${tabs}</div>
      </div>

      <section class="card toolbar">
        <div class="toolbar-row">
          <div class="field">
            <label for="ds-value-input">Integer value</label>
            <input id="ds-value-input" type="text" inputmode="numeric" value="${escapeHtml(explorer.valueInput)}" class="input input-mono input-sm" placeholder="e.g. 42" />
          </div>
          ${indexField}
          <div class="btn-row">
            ${opButtons}
            <button type="button" class="btn btn-ghost ml-auto" data-action="exp-reset-sample">${ICONS.rotateCcw} Reset Sample</button>
          </div>
        </div>
        ${explorer.error ? `<p role="alert" class="error-msg">${escapeHtml(explorer.error)}</p>` : ''}
      </section>

      <div id="active-trace-region">${renderExplorerTraceRegion()}</div>
      <div id="active-concept-region">${renderInlineConceptPanel(explorer.structure)}</div>
    </div>
  `;
}

function renderExplorerTraceRegion() {
  const step = explorer.trace.steps[explorer.stepIndex] || explorer.trace.steps[0];
  const activeLine = step ? step.lines[learning.preferredLanguage] : null;
  const caption = explorer.structure === 'stack'
    ? 'LIFO Stack'
    : explorer.structure === 'queue'
      ? 'FIFO Queue'
      : explorer.structure === 'linked-list'
        ? 'Singly Linked List'
        : 'Binary Search Tree';

  return `
    <div class="sandbox-grid" style="margin-bottom:20px;">
      <div class="card canvas-card">
        <div class="canvas-head">
          <span class="canvas-head-title">${caption}</span>
          <span class="mono">${escapeHtml(explorer.trace.label)}</span>
        </div>
        <div class="canvas-body">${renderStructureSnapshot(step?.snapshot)}</div>
      </div>
      <div>
        ${renderCodePanel({
          operationKey: explorer.trace.operationKey,
          language: learning.preferredLanguage,
          showPseudo,
          activeLine,
          variables: step?.variables || [],
          stepTitle: step?.title || '',
        })}
      </div>
    </div>
    ${renderTimeTravelBar({
      steps: explorer.trace.steps,
      currentIndex: explorer.stepIndex,
      isPlaying,
      speedMs,
      savedJustNow,
      showSave: true,
    })}
  `;
}

function renderAlgorithms() {
  const meta = ALGO_OPTIONS.find((a) => a.id === algoState.selected) || ALGO_OPTIONS[0];
  const modeTabs = ALGO_MODES.map((m) => `
    <button type="button" role="tab" aria-selected="${meta.mode === m.id}" class="tab-btn ${meta.mode === m.id ? 'active' : ''}" data-action="algo-mode" data-algo="${m.defaultAlgo}">
      ${m.label}
    </button>
  `).join('');

  const algoTabs = ALGO_OPTIONS.filter((a) => a.mode === meta.mode).map((a) => `
    <button type="button" role="tab" aria-selected="${algoState.selected === a.id}" class="tab-btn tab-btn-subtle ${algoState.selected === a.id ? 'active' : ''}" data-action="algo-select" data-algo="${a.id}">
      ${escapeHtml(a.label)}
    </button>
  `).join('');

  let toolbarHtml = '';
  if (meta.mode === 'graph') {
    const presetOpts = Object.values(GRAPH_PRESETS).map((p) => `<option value="${p.id}" ${p.id === algoState.graphPreset ? 'selected' : ''}>${escapeHtml(p.label)}</option>`).join('');
    const sourceOpts = algoState.graphData.nodes.map((n) => `<option value="${n}" ${n === algoState.graphStartNode ? 'selected' : ''}>${n}</option>`).join('');
    const showSource = meta.id !== 'floyd-warshall';
    toolbarHtml = `
      <div class="algo-subtabs-row">
        <div class="tab-group tab-group-dark" role="tablist" aria-label="Choose graph algorithm">${algoTabs}</div>
      </div>
      <div class="toolbar-row">
        <div class="field">
          <label for="graph-preset-select">Preset graph</label>
          <select id="graph-preset-select" class="select">${presetOpts}</select>
        </div>
        ${showSource ? `
          <div class="field">
            <label for="graph-start-select">Source</label>
            <select id="graph-start-select" class="select" style="min-width:68px;">${sourceOpts}</select>
          </div>
        ` : ''}
        <div class="field field-grow">
          <label for="graph-edges-input">Weighted edges (U-V:W, max 6 nodes A–F)</label>
          <input id="graph-edges-input" type="text" value="${escapeHtml(algoState.graphEdgesInput)}" class="input input-mono" placeholder="A-B:4, A-C:2, B-D:5" />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" data-action="algo-run">${ICONS.play} Run ${escapeHtml(meta.label)}</button>
          <button type="button" class="btn btn-outline" data-action="graph-reset-preset">${ICONS.rotateCcw} Reset</button>
        </div>
      </div>
    `;
  } else {
    const targetField = meta.mode === 'searching'
      ? `
        <div class="field">
          <label for="algo-target-input">Target</label>
          <input id="algo-target-input" type="text" inputmode="numeric" value="${escapeHtml(algoState.targetInput)}" class="input input-mono input-sm" placeholder="48" />
        </div>
      `
      : '';
    toolbarHtml = `
      <div class="algo-subtabs-row">
        <div class="tab-group tab-group-dark" role="tablist" aria-label="Choose ${meta.mode} algorithm">${algoTabs}</div>
      </div>
      <div class="toolbar-row">
        <div class="field field-grow">
          <label for="algo-dataset-input">Dataset (comma-separated integers)</label>
          <input id="algo-dataset-input" type="text" value="${escapeHtml(algoState.datasetInput)}" class="input input-mono" placeholder="42, 17, 68, 23, 9" />
        </div>
        ${targetField}
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" data-action="algo-run">${ICONS.play} Run ${escapeHtml(meta.label)}</button>
          <button type="button" class="btn btn-outline" data-action="algo-random">${ICONS.shuffle} Randomize</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="container page-wrap">
      <div class="page-head">
        <div>
          <h1 class="page-title">Algorithm Studio</h1>
          <p class="page-desc">Animate sorting, searching, and graph algorithms synchronized with multi-language source code.</p>
        </div>
        <div class="tab-group" role="tablist" aria-label="Algorithm category">${modeTabs}</div>
      </div>

      <section class="card toolbar">
        ${toolbarHtml}
        ${algoState.error ? `<p role="alert" class="error-msg">${escapeHtml(algoState.error)}</p>` : ''}
      </section>

      <div id="active-trace-region">${renderAlgorithmsTraceRegion()}</div>
      <div id="active-concept-region">${renderInlineConceptPanel(algoState.selected)}</div>
    </div>
  `;
}

function renderAlgorithmsTraceRegion() {
  const meta = ALGO_OPTIONS.find((a) => a.id === algoState.selected) || ALGO_OPTIONS[0];
  const step = algoState.trace.steps[algoState.stepIndex] || algoState.trace.steps[0];
  const activeLine = step ? step.lines[learning.preferredLanguage] : null;
  const visualHtml = step?.snapshot?.kind === 'graph'
    ? renderGraph(step.snapshot, step?.comparisons || 0, step?.swaps || 0)
    : renderArrayBars(step?.snapshot, step?.comparisons || 0, step?.swaps || 0, meta.mode);

  return `
    <div class="sandbox-grid" style="margin-bottom:20px;">
      <div class="card canvas-card">
        <div class="canvas-head">
          <span class="canvas-head-title">${escapeHtml(meta.label)}</span>
          <span class="mono">${escapeHtml(algoState.trace.summary)}</span>
        </div>
        <div class="canvas-body">${visualHtml}</div>
      </div>
      <div>
        ${renderCodePanel({
          operationKey: algoState.trace.operationKey,
          language: learning.preferredLanguage,
          showPseudo,
          activeLine,
          variables: step?.variables || [],
          stepTitle: step?.title || '',
        })}
      </div>
    </div>
    ${renderTimeTravelBar({
      steps: algoState.trace.steps,
      currentIndex: algoState.stepIndex,
      isPlaying,
      speedMs,
      savedJustNow,
      showSave: true,
    })}
  `;
}

function renderConceptComplexityGrid(c) {
  if (c.category === 'structure') {
    return `
      <div class="concept-metrics">
        <div class="concept-metric"><span class="concept-metric-label">Access</span><span class="concept-metric-val mono">${escapeHtml(c.complexity.access)}</span></div>
        <div class="concept-metric"><span class="concept-metric-label">Search</span><span class="concept-metric-val mono">${escapeHtml(c.complexity.search)}</span></div>
        <div class="concept-metric"><span class="concept-metric-label">Insert</span><span class="concept-metric-val mono">${escapeHtml(c.complexity.insert)}</span></div>
        <div class="concept-metric"><span class="concept-metric-label">Delete</span><span class="concept-metric-val mono">${escapeHtml(c.complexity.delete)}</span></div>
        <div class="concept-metric"><span class="concept-metric-label">Space</span><span class="concept-metric-val mono">${escapeHtml(c.complexity.space)}</span></div>
      </div>
    `;
  }
  return `
    <div class="concept-metrics">
      <div class="concept-metric"><span class="concept-metric-label">Best</span><span class="concept-metric-val mono c-best">${escapeHtml(c.complexity.best)}</span></div>
      <div class="concept-metric"><span class="concept-metric-label">Average</span><span class="concept-metric-val mono c-avg">${escapeHtml(c.complexity.average)}</span></div>
      <div class="concept-metric"><span class="concept-metric-label">Worst</span><span class="concept-metric-val mono c-worst">${escapeHtml(c.complexity.worst)}</span></div>
      <div class="concept-metric"><span class="concept-metric-label">Space</span><span class="concept-metric-val mono">${escapeHtml(c.complexity.space)}</span></div>
    </div>
  `;
}

function renderInlineConceptPanel(topicId) {
  const c = TOPIC_CONCEPTS[topicId];
  if (!c) return '';

  const stepsHtml = c.working.map((step, i) => `
    <li>
      <span class="concept-step-num mono">${i + 1}</span>
      <span>${escapeHtml(step)}</span>
    </li>
  `).join('');

  const termsHtml = c.concepts.slice(0, 4).map((item) => `
    <div class="concept-term-row">
      <dt>${escapeHtml(item.term)}</dt>
      <dd>${escapeHtml(item.desc)}</dd>
    </div>
  `).join('');

  return `
    <section class="card concept-inline-panel" aria-label="Theory and working for ${escapeHtml(c.title)}">
      <div class="concept-inline-head">
        <div>
          <span class="concept-kicker mono">${escapeHtml(c.categoryLabel)} · Theory &amp; Working</span>
          <h2 class="concept-inline-title">How ${escapeHtml(c.title)} Works</h2>
        </div>
        <div class="concept-inline-actions">
          <button type="button" class="btn btn-sm btn-outline" data-nav="concepts" data-topic="${escapeHtml(c.id)}">Full Guide</button>
          <button type="button" class="btn btn-sm btn-secondary" data-nav="practice" data-filter="${escapeHtml(c.practiceFilter)}">Practice ${ICONS.arrowRight}</button>
        </div>
      </div>

      <p class="concept-about-text">${escapeHtml(c.about)}</p>
      ${renderConceptComplexityGrid(c)}

      <div class="concept-inline-cols">
        <div class="concept-block">
          <h3 class="concept-subhead">Step-by-Step Working</h3>
          <ol class="concept-steps">${stepsHtml}</ol>
        </div>
        <div class="concept-block">
          <h3 class="concept-subhead">Core Concepts</h3>
          <dl class="concept-terms">${termsHtml}</dl>
        </div>
      </div>
    </section>
  `;
}

function renderConcepts() {
  const visibleKeys = ALL_CONCEPT_KEYS.filter(
    (k) => conceptsState.category === 'all' || TOPIC_CONCEPTS[k].category === conceptsState.category,
  );
  const selected = TOPIC_CONCEPTS[conceptsState.selectedId] || TOPIC_CONCEPTS[visibleKeys[0]] || TOPIC_CONCEPTS.stack;

  const catTabs = CONCEPT_CATEGORIES.map((cat) => `
    <button type="button" class="tab-btn ${conceptsState.category === cat.id ? 'active' : ''}" data-action="concept-cat" data-cat="${cat.id}">
      ${escapeHtml(cat.label)}
    </button>
  `).join('');

  const sidebarItems = visibleKeys.map((k) => {
    const item = TOPIC_CONCEPTS[k];
    return `
      <button type="button" class="concept-list-btn ${selected.id === k ? 'active' : ''}" data-action="concept-select" data-topic="${escapeHtml(k)}">
        <span class="concept-list-title">${escapeHtml(item.shortLabel)}</span>
        <span class="concept-list-meta mono">${escapeHtml(item.categoryLabel)}</span>
      </button>
    `;
  }).join('');

  const stepsHtml = selected.working.map((step, i) => `
    <li>
      <span class="concept-step-num mono">${i + 1}</span>
      <span>${escapeHtml(step)}</span>
    </li>
  `).join('');

  const termsHtml = selected.concepts.map((item) => `
    <div class="concept-term-row">
      <dt>${escapeHtml(item.term)}</dt>
      <dd>${escapeHtml(item.desc)}</dd>
    </div>
  `).join('');

  const propsHtml = selected.properties.map((p) => `<span class="concept-prop">${escapeHtml(p)}</span>`).join('');
  const appsHtml = selected.applications.map((a) => `<li>${escapeHtml(a)}</li>`).join('');
  const prosHtml = selected.strengths.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  const consHtml = selected.limitations.map((l) => `<li>${escapeHtml(l)}</li>`).join('');

  const vizAttrs = selected.visualize.structure
    ? `data-nav="${selected.visualize.page}" data-structure="${selected.visualize.structure}"`
    : selected.visualize.algo
      ? `data-nav="${selected.visualize.page}" data-algo="${selected.visualize.algo}"`
      : `data-nav="${selected.visualize.page}"`;

  return `
    <div class="container page-wrap">
      <div class="page-head">
        <div>
          <h1 class="page-title">Concepts &amp; Theory Guide</h1>
          <p class="page-desc">Understand how every data structure and algorithm works, key rules, complexities, and real-world trade-offs.</p>
        </div>
        <div class="tab-group" role="tablist" aria-label="Filter concept category">${catTabs}</div>
      </div>

      <div class="concept-layout">
        <aside class="concept-sidebar card" aria-label="Topics list">
          <div class="concept-sidebar-head mono">${visibleKeys.length} Topics</div>
          <div class="concept-list">${sidebarItems}</div>
        </aside>

        <article class="card concept-detail">
          <header class="concept-detail-head">
            <div>
              <span class="concept-kicker mono">${escapeHtml(selected.categoryLabel)}</span>
              <h2 class="concept-detail-title">${escapeHtml(selected.title)}</h2>
              <p class="concept-tagline">${escapeHtml(selected.tagline)}</p>
            </div>
            <div class="concept-detail-actions">
              <button type="button" class="btn btn-primary btn-sm" ${vizAttrs}>${escapeHtml(selected.visualize.label)}</button>
              <button type="button" class="btn btn-outline btn-sm" data-nav="practice" data-filter="${escapeHtml(selected.practiceFilter)}">Practice Quiz</button>
            </div>
          </header>

          <div class="concept-props-row">${propsHtml}</div>

          <section class="concept-section">
            <h3 class="concept-subhead">About ${escapeHtml(selected.title)}</h3>
            <p class="concept-about-text">${escapeHtml(selected.about)}</p>
          </section>

          <section class="concept-section">
            <h3 class="concept-subhead">Complexity &amp; Performance</h3>
            ${renderConceptComplexityGrid(selected)}
            <p class="concept-note">${escapeHtml(selected.complexity.note)}</p>
          </section>

          <section class="concept-section">
            <h3 class="concept-subhead">How It Works (Step-by-Step)</h3>
            <ol class="concept-steps">${stepsHtml}</ol>
          </section>

          <section class="concept-section">
            <h3 class="concept-subhead">Core Concepts &amp; Terminology</h3>
            <dl class="concept-terms concept-terms-grid">${termsHtml}</dl>
          </section>

          <section class="concept-section">
            <h3 class="concept-subhead">Real-World Applications</h3>
            <ul class="concept-bullets">${appsHtml}</ul>
          </section>

          <div class="concept-tradeoffs">
            <section class="concept-tradeoff-box">
              <h3 class="concept-subhead concept-subhead-good">Strengths</h3>
              <ul class="concept-bullets">${prosHtml}</ul>
            </section>
            <section class="concept-tradeoff-box">
              <h3 class="concept-subhead concept-subhead-warn">Limitations</h3>
              <ul class="concept-bullets">${consHtml}</ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  `;
}

function renderCodeLab() {
  const filteredKeys = ALL_CODE_KEYS.filter((k) => labState.groupFilter === 'all' || CODE_LIBRARY[k].group === labState.groupFilter);
  const selected = CODE_LIBRARY[labState.selectedKey] || CODE_LIBRARY['stack-push'];

  const groupTabs = LAB_GROUPS.map((g) => `
    <button type="button" class="tab-btn ${labState.groupFilter === g.id ? 'active' : ''}" data-action="lab-group" data-group="${g.id}">
      ${g.label}
    </button>
  `).join('');

  const listHtml = filteredKeys.map((k) => {
    const e = CODE_LIBRARY[k];
    return `
      <button type="button" class="lab-item ${k === labState.selectedKey ? 'active' : ''}" data-action="lab-select" data-key="${k}">
        <strong>${escapeHtml(e.title)}</strong>
        <span>${escapeHtml(e.complexity.average)} avg · ${escapeHtml(e.complexity.space)} space</span>
      </button>
    `;
  }).join('');

  const renderStaticCode = (lang) => {
    const lines = selected.code[lang].split('\n');
    return `
      <div class="code-panel">
        <div class="code-meta">
          <span class="code-meta-title">${escapeHtml(LANG_LIST.find((l) => l.id === lang)?.label || lang)}</span>
          <span class="mono">${lines.length} lines</span>
        </div>
        <div class="code-body" style="min-height:auto;font-size:0.75rem;">
          ${lines.map((line, i) => `
            <div class="code-line">
              <span class="code-ln">${i + 1}</span>
              <span class="code-text">${highlightLineHtml(line, lang)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  const langOptions = (sel) => LANG_LIST.map((l) => `<option value="${l.id}" ${l.id === sel ? 'selected' : ''}>${l.label}</option>`).join('');

  const tableRows = ALL_CODE_KEYS.map((k) => {
    const e = CODE_LIBRARY[k];
    return `
      <tr>
        <td style="font-weight:500;color:var(--text);">${escapeHtml(e.title)}</td>
        <td style="color:var(--text-muted);text-transform:capitalize;">${escapeHtml(e.group.replace('-', ' '))}</td>
        <td class="c-best">${escapeHtml(e.complexity.best)}</td>
        <td class="c-avg">${escapeHtml(e.complexity.average)}</td>
        <td class="c-worst">${escapeHtml(e.complexity.worst)}</td>
        <td class="mono" style="font-size:0.75rem;color:var(--sky-text);">${escapeHtml(e.complexity.space)}</td>
      </tr>
    `;
  }).join('');

  return `
    <div class="container page-wrap">
      <div class="page-head">
        <div>
          <h1 class="page-title">Code &amp; Complexity Lab</h1>
          <p class="page-desc">Compare idioms across Python, JavaScript, C, and C++ alongside pseudocode and Big-O growth.</p>
        </div>
        <div class="tab-group">${groupTabs}</div>
      </div>

      <section class="lab-layout">
        <div class="card lab-list">${listHtml}</div>

        <div class="card card-pad" style="display:flex;flex-direction:column;gap:18px;">
          <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:16px;">
            <div>
              <h2 style="font-size:1.35rem;font-weight:700;">${escapeHtml(selected.title)}</h2>
              <p style="margin-top:4px;font-size:0.875rem;color:var(--text-secondary);">${escapeHtml(selected.shortDesc)}</p>
            </div>
            <div class="lab-select-row">
              <label>Primary:
                <select id="lab-primary-lang" class="select">${langOptions(learning.preferredLanguage)}</select>
              </label>
              <span style="color:var(--text-dim);">${ICONS.arrowLeftRight}</span>
              <label>Compare:
                <select id="lab-compare-lang" class="select">${langOptions(labState.compareLang)}</select>
              </label>
            </div>
          </div>

          <div class="lab-compare-grid">
            ${renderStaticCode(learning.preferredLanguage)}
            ${renderStaticCode(labState.compareLang)}
          </div>

          <div class="card" style="background:#070707;padding:16px;">
            <div style="font-size:0.75rem;font-weight:600;color:var(--text-secondary);margin-bottom:8px;">Pseudocode</div>
            <pre class="pseudo-pre" style="padding:0;">${escapeHtml(selected.pseudocode)}</pre>
            <p style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);font-size:0.875rem;color:var(--text-muted);">
              ${escapeHtml(selected.complexity.note)}
            </p>
          </div>
        </div>
      </section>

      <section class="card card-pad" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
          <div>
            <h2 style="font-size:1.25rem;font-weight:700;">Interactive Big-O Growth Explorer</h2>
            <p style="font-size:0.875rem;color:var(--text-muted);">Drag input size n to see how constant, logarithmic, linear, and quadratic work diverge.</p>
          </div>
          <label for="bigo-n-slider" style="display:flex;align-items:center;gap:12px;font-size:0.875rem;color:var(--text-secondary);">
            <span>Input size <strong id="bigo-n-val" class="mono tabular" style="color:var(--sky-text);">n = ${labState.sampleN}</strong></span>
            <input id="bigo-n-slider" type="range" min="2" max="32" value="${labState.sampleN}" style="width:160px;accent-color:#f3f1ea;cursor:pointer;" />
          </label>
        </div>
        <div id="bigo-chart-container">${renderComplexityChart(labState.sampleN)}</div>
      </section>

      <section class="card" style="overflow:hidden;">
        <div style="padding:16px 20px;border-bottom:1px solid var(--border);">
          <h2 style="font-size:1.125rem;font-weight:700;">Complete Time &amp; Space Complexity Reference</h2>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Operation</th>
                <th>Category</th>
                <th>Best</th>
                <th>Average</th>
                <th>Worst</th>
                <th>Space</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}

function matchesQuizFilter(challenge, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'sorting') return ['bubble', 'selection', 'insertion'].includes(challenge.topic);
  if (filterId === 'searching') return ['binary-search', 'linear-search'].includes(challenge.topic);
  if (filterId === 'graph') return ['dfs', 'bfs', 'dijkstra', 'prim', 'floyd-warshall'].includes(challenge.topic);
  return challenge.topic === filterId;
}

function renderPractice() {
  const filtered = CHALLENGES.filter((c) => matchesQuizFilter(c, practiceState.filter));

  const answeredCount = Object.keys(learning.completedChallenges).length;
  const correctCount = Object.values(learning.completedChallenges).filter((c) => c.correct).length;

  const filterBtns = QUIZ_FILTERS.map((f) => {
    const count = CHALLENGES.filter((c) => matchesQuizFilter(c, f.id)).length;
    return `
      <button type="button" class="tab-btn ${practiceState.filter === f.id ? 'active' : ''}" data-action="quiz-filter" data-filter="${f.id}">
        ${f.label} <span class="tab-count">${count}</span>
      </button>
    `;
  }).join('');

  const cardsHtml = filtered.map((ch, idx) => {
    const record = learning.completedChallenges[ch.id];
    const hasAnswered = Boolean(record);

    const snippetHtml = ch.snippet
      ? `
        <div class="quiz-snippet">
          <div class="quiz-snippet-lang mono">${escapeHtml(ch.snippetLanguage || 'code')}</div>
          ${ch.snippet.split('\n').map((line) => `<div>${highlightLineHtml(line, ch.snippetLanguage || 'javascript')}</div>`).join('')}
        </div>
      `
      : '';

    const optionsHtml = ch.options.map((opt, optIdx) => {
      const isSelected = record?.selectedIndex === optIdx;
      const isCorrectOpt = optIdx === ch.correctIndex;
      const cls = ['quiz-opt'];
      if (hasAnswered) {
        if (isCorrectOpt) cls.push('is-correct');
        else if (isSelected && !record.correct) cls.push('is-wrong');
        else cls.push('is-dim');
      }
      return `
        <button type="button" class="${cls.join(' ')}" data-action="quiz-answer" data-id="${ch.id}" data-topic="${ch.topic}" data-opt="${optIdx}" data-correct="${ch.correctIndex}" ${hasAnswered ? 'disabled' : ''}>
          <span class="mono" style="font-size:0.75rem;opacity:0.75;">${String.fromCharCode(65 + optIdx)}.</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    }).join('');

    const expHtml = hasAnswered
      ? `
        <div class="quiz-exp">
          <p><strong style="color:${record.correct ? 'var(--emerald-text)' : 'var(--rose-text)'};margin-right:6px;">${record.correct ? 'Correct.' : 'Not quite.'}</strong>${escapeHtml(ch.explanation)}</p>
          <button type="button" class="btn-link" style="font-size:0.75rem;" data-action="quiz-retry" data-id="${ch.id}">${ICONS.rotateCcw} Retry</button>
        </div>
      `
      : '';

    return `
      <article class="card quiz-card">
        <div class="quiz-meta">
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="mono">Q${idx + 1}</span>
            <span class="sep">·</span>
            <span style="color:var(--sky-text);font-weight:500;">${escapeHtml(ch.topicLabel)}</span>
            <span class="sep">·</span>
            <span>${escapeHtml(ch.difficulty)}</span>
          </div>
          ${record ? `<span style="font-weight:600;color:${record.correct ? 'var(--emerald-text)' : 'var(--rose-text)'};">${record.correct ? 'Solved' : 'Review'}</span>` : ''}
        </div>
        <h2 class="quiz-prompt">${escapeHtml(ch.prompt)}</h2>
        ${snippetHtml}
        <div class="quiz-options">${optionsHtml}</div>
        ${expHtml}
      </article>
    `;
  }).join('');

  return `
    <div class="container container-narrow page-wrap">
      <div class="page-head">
        <div>
          <h1 class="page-title">Practice Arena</h1>
          <p class="page-desc">Short diagnostic challenges with instant explanations saved to your browser.</p>
        </div>
        <div style="display:flex;align-items:center;gap:20px;font-size:0.875rem;color:var(--text-secondary);">
          <span>Score: <strong class="tabular" style="color:var(--text);">${correctCount} / ${CHALLENGES.length}</strong></span>
          <span class="sep">·</span>
          <span>Attempted: <strong class="tabular" style="color:var(--text);">${answeredCount}</strong></span>
          <span class="sep">·</span>
          <span>Streak: <strong class="tabular" style="color:var(--emerald-text);">${learning.streakCount}</strong></span>
        </div>
      </div>

      <div class="tab-group">${filterBtns}</div>
      <div class="quiz-list">${cardsHtml}</div>
    </div>
  `;
}

function renderHistory() {
  const solvedCount = Object.values(learning.completedChallenges).filter((c) => c.correct).length;
  const topicPct = Math.round((learning.exploredTopics.length / TOTAL_TOPICS) * 100);
  const quizPct = Math.round((solvedCount / CHALLENGES.length) * 100);

  const clearControls = historyState.confirmClear
    ? `
      <span style="font-size:0.75rem;font-weight:500;color:var(--rose-text);">Clear all saved progress?</span>
      <button type="button" class="btn btn-sm btn-danger-solid" data-action="hist-clear-confirm">Confirm Clear</button>
      <button type="button" class="btn btn-sm btn-outline" data-action="hist-clear-cancel">Cancel</button>
    `
    : `<button type="button" class="btn btn-sm btn-outline" data-action="hist-clear-ask">${ICONS.trash} Clear History</button>`;

  const replaySection = historyState.replayRecord
    ? `<div id="active-trace-region">${renderReplayRegion()}</div>`
    : '';

  const expsHtml = learning.savedExperiments.length === 0
    ? `
      <div class="card card-pad" style="font-size:0.875rem;color:var(--text-muted);">
        No saved experiments yet. Run an operation in the Data Structure Explorer or Algorithm Studio and click <strong>Save Trace</strong>.
      </div>
    `
    : `
      <div class="exp-grid">
        ${learning.savedExperiments.map((exp) => `
          <div class="card exp-card">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;color:var(--text-muted);">
                <span class="mono" style="color:var(--sky-text);">${escapeHtml(exp.source === 'explorer' ? 'Explorer' : 'Algorithms')} · ${exp.stepCount} steps</span>
                <span class="mono tabular">${formatRelativeTime(exp.savedAt)}</span>
              </div>
              <h3 style="margin-top:6px;font-size:1.05rem;font-weight:600;color:var(--text);">${escapeHtml(exp.title)}</h3>
              <p style="margin-top:4px;font-size:0.875rem;color:var(--text-secondary);">${escapeHtml(exp.summary)}</p>
            </div>
            <div class="exp-foot">
              <button type="button" class="btn-link" style="font-size:0.75rem;" data-action="hist-replay" data-id="${exp.id}">${ICONS.play} Replay Trace</button>
              <button type="button" class="btn btn-ghost btn-sm" style="color:var(--text-dim);" data-action="hist-remove" data-id="${exp.id}" aria-label="Remove saved experiment ${escapeHtml(exp.title)}">${ICONS.trash}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

  const activityHtml = learning.recentActivity.length === 0
    ? '<p style="font-size:0.875rem;color:var(--text-muted);">No activity recorded yet.</p>'
    : `
      <ul class="activity-list">
        ${learning.recentActivity.slice(0, 12).map((item) => `
          <li>
            <div>
              <strong style="font-weight:500;color:var(--text);">${escapeHtml(item.title)}</strong>
              <span style="color:var(--text-muted);margin-left:8px;font-size:0.75rem;">${escapeHtml(item.detail)}</span>
            </div>
            <span class="mono tabular" style="color:var(--text-dim);font-size:0.75rem;">${formatRelativeTime(item.timestamp)}</span>
          </li>
        `).join('')}
      </ul>
    `;

  return `
    <div class="container container-history page-wrap">
      <div class="page-head">
        <div>
          <h1 class="page-title">Learning History</h1>
          <p class="page-desc">Locally stored progress, completed challenges, and replayable Time-Travel traces.</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <button type="button" class="btn btn-sm btn-secondary" data-action="hist-export">${ICONS.download} Export JSON</button>
          ${clearControls}
        </div>
      </div>

      <section class="progress-grid">
        <div class="card card-pad">
          <div style="display:flex;align-items:baseline;justify-content:space-between;">
            <h2 style="font-size:0.9375rem;font-weight:600;">Topic Exploration</h2>
            <span class="mono tabular" style="font-size:0.875rem;font-weight:600;color:var(--sky-text);">${learning.exploredTopics.length} / ${TOTAL_TOPICS}</span>
          </div>
          <div class="progress-track"><div class="progress-fill-sky" style="width:${topicPct}%;"></div></div>
          <div class="topics-inline">
            ${Object.entries(TOPIC_LABELS).map(([k, label]) => `<span class="${learning.exploredTopics.includes(k) ? 'done' : 'todo'}">${learning.exploredTopics.includes(k) ? '✓ ' : ''}${label}</span>`).join('')}
          </div>
        </div>

        <div class="card card-pad">
          <div style="display:flex;align-items:baseline;justify-content:space-between;">
            <h2 style="font-size:0.9375rem;font-weight:600;">Practice Challenges</h2>
            <span class="mono tabular" style="font-size:0.875rem;font-weight:600;color:var(--emerald-text);">${solvedCount} / ${CHALLENGES.length}</span>
          </div>
          <div class="progress-track"><div class="progress-fill-emerald" style="width:${quizPct}%;"></div></div>
          <p style="font-size:0.75rem;color:var(--text-muted);">
            Total operations run: <strong class="tabular" style="color:var(--text);">${learning.totalOperationsRun}</strong> · Active streak: <strong class="tabular" style="color:var(--emerald-text);">${learning.streakCount}</strong>
          </p>
        </div>
      </section>

      ${replaySection}

      <section style="display:flex;flex-direction:column;gap:14px;">
        <h2 style="font-size:1.25rem;font-weight:700;">Saved Time-Travel Experiments</h2>
        ${expsHtml}
      </section>

      <section style="display:flex;flex-direction:column;gap:14px;">
        <h2 style="font-size:1.25rem;font-weight:700;">Recent Activity Log</h2>
        ${activityHtml}
      </section>
    </div>
  `;
}

function renderReplayRegion() {
  const rec = historyState.replayRecord;
  if (!rec) return '';
  const step = rec.steps[historyState.replayStep] || rec.steps[0];
  const visual = step?.snapshot?.kind === 'array'
    ? renderArrayBars(step.snapshot, step.comparisons || 0, step.swaps || 0, String(rec.operationKey || '').startsWith('search') ? 'searching' : 'sorting')
    : step?.snapshot?.kind === 'graph'
      ? renderGraph(step.snapshot, step.comparisons || 0, step.swaps || 0)
      : renderStructureSnapshot(step?.snapshot);

  return `
    <section class="card card-pad" style="border-color:rgba(243,241,234,0.35);display:flex;flex-direction:column;gap:16px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div class="mono" style="font-size:0.75rem;color:var(--pearl);">Replaying Saved Trace</div>
          <h2 style="font-size:1.125rem;font-weight:700;">${escapeHtml(rec.title)}</h2>
        </div>
        <button type="button" class="btn btn-sm btn-outline" data-action="hist-close-replay">Close Replay</button>
      </div>
      <div class="card" style="background:#070707;">${visual}</div>
      ${renderTimeTravelBar({
        steps: rec.steps,
        currentIndex: historyState.replayStep,
        isPlaying,
        speedMs,
        savedJustNow: false,
        showSave: false,
      })}
    </section>
  `;
}

function renderActiveTraceSection() {
  const region = document.getElementById('active-trace-region');
  if (!region) return;
  if (currentPage === 'explorer') {
    region.innerHTML = renderExplorerTraceRegion();
    const conceptRegion = document.getElementById('active-concept-region');
    if (conceptRegion) conceptRegion.innerHTML = renderInlineConceptPanel(explorer.structure);
  } else if (currentPage === 'algorithms') {
    region.innerHTML = renderAlgorithmsTraceRegion();
    const conceptRegion = document.getElementById('active-concept-region');
    if (conceptRegion) conceptRegion.innerHTML = renderInlineConceptPanel(algoState.selected);
  } else if (currentPage === 'history' && historyState.replayRecord) {
    region.innerHTML = renderReplayRegion();
  }
}

function renderPage() {
  if (!appEl) return;
  switch (currentPage) {
    case 'dashboard':
      appEl.innerHTML = renderDashboard();
      startHeroTimer();
      break;
    case 'explorer':
      appEl.innerHTML = renderExplorer();
      break;
    case 'algorithms':
      appEl.innerHTML = renderAlgorithms();
      break;
    case 'concepts':
      appEl.innerHTML = renderConcepts();
      break;
    case 'codelab':
      appEl.innerHTML = renderCodeLab();
      break;
    case 'practice':
      appEl.innerHTML = renderPractice();
      break;
    case 'history':
      appEl.innerHTML = renderHistory();
      break;
  }
}

// ---------- ACTIONS ----------

function switchExplorerStructure(next, shouldRender = true) {
  stopPlayback();
  savedJustNow = false;
  explorer.structure = next;
  explorer.error = null;
  if (next === 'stack') {
    explorer.trace = stackPeek(explorer.stackItems).trace;
  } else if (next === 'queue') {
    explorer.trace = queuePeek(explorer.queueItems).trace;
  } else if (next === 'linked-list') {
    explorer.trace = llTraverse(explorer.llItems).trace;
  } else {
    explorer.trace = bstTraverse(explorer.bstRoot, 'inorder').trace;
  }
  explorer.stepIndex = 0;
  if (shouldRender) renderPage();
}

function runExplorerOp(op) {
  stopPlayback();
  savedJustNow = false;
  explorer.error = null;

  const valInput = document.getElementById('ds-value-input');
  const idxInput = document.getElementById('ds-index-input');
  if (valInput) explorer.valueInput = valInput.value;
  if (idxInput) explorer.indexInput = idxInput.value;

  const applyTrace = (res, topicKey) => {
    explorer.trace = res.trace;
    explorer.stepIndex = 0;
    if (res.trace.error) {
      explorer.error = res.trace.error;
    } else {
      updateLearning(recordOperation(learning, topicKey, `${TOPIC_LABELS[topicKey]} · ${res.trace.label}`, res.trace.summary, 'structure'));
    }
    renderPage();
    startPlayback();
  };

  if (op === 'stack-push') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    const res = stackPush(explorer.stackItems, p.value);
    explorer.stackItems = res.items;
    applyTrace(res, 'stack');
  } else if (op === 'stack-pop') {
    const res = stackPop(explorer.stackItems);
    explorer.stackItems = res.items;
    applyTrace(res, 'stack');
  } else if (op === 'stack-peek') {
    applyTrace(stackPeek(explorer.stackItems), 'stack');
  } else if (op === 'queue-enqueue') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    const res = queueEnqueue(explorer.queueItems, p.value);
    explorer.queueItems = res.items;
    applyTrace(res, 'queue');
  } else if (op === 'queue-dequeue') {
    const res = queueDequeue(explorer.queueItems);
    explorer.queueItems = res.items;
    applyTrace(res, 'queue');
  } else if (op === 'queue-peek') {
    applyTrace(queuePeek(explorer.queueItems), 'queue');
  } else if (op === 'll-insert-head') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    const res = llInsertHead(explorer.llItems, p.value);
    explorer.llItems = res.items;
    applyTrace(res, 'linked-list');
  } else if (op === 'll-insert-tail') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    const res = llInsertTail(explorer.llItems, p.value);
    explorer.llItems = res.items;
    applyTrace(res, 'linked-list');
  } else if (op === 'll-insert-at') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    const ip = parseNumberInput(explorer.indexInput);
    if (!ip.ok) { explorer.error = 'Enter a valid index number.'; renderPage(); return; }
    const res = llInsertAt(explorer.llItems, ip.value, p.value);
    explorer.llItems = res.items;
    applyTrace(res, 'linked-list');
  } else if (op === 'll-delete') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    const res = llDelete(explorer.llItems, p.value);
    explorer.llItems = res.items;
    applyTrace(res, 'linked-list');
  } else if (op === 'll-search') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    applyTrace(llSearch(explorer.llItems, p.value), 'linked-list');
  } else if (op === 'll-traverse') {
    applyTrace(llTraverse(explorer.llItems), 'linked-list');
  } else if (op === 'bst-insert') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    const res = bstInsert(explorer.bstRoot, p.value);
    explorer.bstRoot = res.root;
    applyTrace(res, 'bst');
  } else if (op === 'bst-search') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    applyTrace(bstSearch(explorer.bstRoot, p.value), 'bst');
  } else if (op === 'bst-delete') {
    const p = parseNumberInput(explorer.valueInput);
    if (!p.ok) { explorer.error = p.error; renderPage(); return; }
    const res = bstDelete(explorer.bstRoot, p.value);
    explorer.bstRoot = res.root;
    applyTrace(res, 'bst');
  } else if (op === 'bst-inorder') {
    applyTrace(bstTraverse(explorer.bstRoot, 'inorder'), 'bst');
  } else if (op === 'bst-preorder') {
    applyTrace(bstTraverse(explorer.bstRoot, 'preorder'), 'bst');
  } else if (op === 'bst-postorder') {
    applyTrace(bstTraverse(explorer.bstRoot, 'postorder'), 'bst');
  }
}

function resetExplorerSample() {
  stopPlayback();
  explorer.error = null;
  if (explorer.structure === 'stack') {
    explorer.stackItems = [...DEFAULT_STACK];
    explorer.trace = stackPeek(explorer.stackItems).trace;
  } else if (explorer.structure === 'queue') {
    explorer.queueItems = [...DEFAULT_QUEUE];
    explorer.trace = queuePeek(explorer.queueItems).trace;
  } else if (explorer.structure === 'linked-list') {
    explorer.llItems = [...DEFAULT_LL];
    explorer.trace = llTraverse(explorer.llItems).trace;
  } else {
    explorer.bstRoot = buildBSTFromValues(DEFAULT_BST_VALUES);
    explorer.trace = bstTraverse(explorer.bstRoot, 'inorder').trace;
  }
  explorer.stepIndex = 0;
  renderPage();
}

function buildAlgoTrace(id, dataset, target, graphData = algoState.graphData, startNode = algoState.graphStartNode) {
  switch (id) {
    case 'bubble': return bubbleSortTrace(dataset);
    case 'selection': return selectionSortTrace(dataset);
    case 'insertion': return insertionSortTrace(dataset);
    case 'linear': return linearSearchTrace(dataset, target);
    case 'binary': return binarySearchTrace(dataset, target);
    case 'dfs': return dfsTrace(graphData, startNode);
    case 'bfs': return bfsTrace(graphData, startNode);
    case 'dijkstra': return dijkstraTrace(graphData, startNode);
    case 'prim': return primTrace(graphData, startNode);
    case 'floyd-warshall': return floydWarshallTrace(graphData);
    default: return bubbleSortTrace(dataset);
  }
}

function parseSafeTarget(raw, fallback = 48) {
  const parsed = parseNumberInput(raw);
  return parsed.ok ? parsed.value : fallback;
}

function switchAlgorithm(id, shouldRender = true) {
  stopPlayback();
  savedJustNow = false;
  algoState.selected = id;
  algoState.error = null;
  const meta = ALGO_OPTIONS.find((a) => a.id === id) || ALGO_OPTIONS[0];
  if (meta.mode === 'graph') {
    if (id === 'floyd-warshall' && algoState.graphPreset === 'balanced') {
      algoState.graphPreset = 'compact';
      algoState.graphEdgesInput = GRAPH_PRESETS.compact.edgeText;
      algoState.graphData = buildPresetGraph('compact');
      algoState.graphStartNode = algoState.graphData.nodes[0] || 'A';
    }
    algoState.trace = buildAlgoTrace(id, [], 0, algoState.graphData, algoState.graphStartNode);
  } else {
    const baseData = meta.mode === 'searching' ? DEFAULT_SEARCH_DATA : DEFAULT_SORT_DATA;
    algoState.datasetInput = baseData.join(', ');
    algoState.trace = buildAlgoTrace(id, baseData, parseSafeTarget(algoState.targetInput, 48));
  }
  algoState.stepIndex = 0;
  if (shouldRender) renderPage();
}

function runAlgorithm() {
  stopPlayback();
  savedJustNow = false;
  const meta = ALGO_OPTIONS.find((a) => a.id === algoState.selected) || ALGO_OPTIONS[0];

  if (meta.mode === 'graph') {
    const edgeInput = document.getElementById('graph-edges-input');
    if (edgeInput) algoState.graphEdgesInput = edgeInput.value;
    const presetPos = GRAPH_PRESETS[algoState.graphPreset]?.positions || null;
    const parsed = parseGraphEdges(algoState.graphEdgesInput, presetPos);
    if (!parsed.ok) {
      algoState.error = parsed.error;
      renderPage();
      return;
    }
    algoState.graphData = parsed.graph;
    if (!algoState.graphData.nodes.includes(algoState.graphStartNode)) {
      algoState.graphStartNode = algoState.graphData.nodes[0] || 'A';
    }
    algoState.error = null;
    algoState.trace = buildAlgoTrace(algoState.selected, [], 0, algoState.graphData, algoState.graphStartNode);
    algoState.stepIndex = 0;
    updateLearning(recordOperation(learning, 'graph', algoState.trace.label, algoState.trace.summary, 'algorithm'));
    renderPage();
    startPlayback();
    return;
  }

  const dsInput = document.getElementById('algo-dataset-input');
  const tgtInput = document.getElementById('algo-target-input');
  if (dsInput) algoState.datasetInput = dsInput.value;
  if (tgtInput) algoState.targetInput = tgtInput.value;

  const listParsed = parseNumberList(algoState.datasetInput, 2, 12);
  if (!listParsed.ok) {
    algoState.error = listParsed.error;
    renderPage();
    return;
  }
  let targetVal = 0;
  if (meta.mode === 'searching') {
    const tParsed = parseNumberInput(algoState.targetInput);
    if (!tParsed.ok) {
      algoState.error = 'Enter a valid integer target to search for.';
      renderPage();
      return;
    }
    targetVal = tParsed.value;
  }

  algoState.error = null;
  algoState.trace = buildAlgoTrace(algoState.selected, listParsed.values, targetVal);
  algoState.stepIndex = 0;
  const topic = meta.mode === 'searching' ? 'searching' : 'sorting';
  updateLearning(recordOperation(learning, topic, algoState.trace.label, algoState.trace.summary, 'algorithm'));
  renderPage();
  startPlayback();
}

function resetGraphPreset(presetId = algoState.graphPreset) {
  stopPlayback();
  const preset = GRAPH_PRESETS[presetId] || GRAPH_PRESETS.balanced;
  algoState.graphPreset = preset.id;
  algoState.graphEdgesInput = preset.edgeText;
  algoState.graphData = buildPresetGraph(preset.id);
  algoState.graphStartNode = algoState.graphData.nodes[0] || 'A';
  algoState.error = null;
  algoState.trace = buildAlgoTrace(algoState.selected, [], 0, algoState.graphData, algoState.graphStartNode);
  algoState.stepIndex = 0;
  renderPage();
}

function randomizeAlgoData() {
  stopPlayback();
  const meta = ALGO_OPTIONS.find((a) => a.id === algoState.selected) || ALGO_OPTIONS[0];
  const nums = Array.from({ length: 7 }, () => Math.floor(Math.random() * 88) + 6);
  if (meta.mode === 'searching') {
    nums.sort((a, b) => a - b);
    algoState.targetInput = String(nums[Math.floor(Math.random() * nums.length)]);
  }
  algoState.datasetInput = nums.join(', ');
  algoState.error = null;
  algoState.trace = buildAlgoTrace(algoState.selected, nums, parseSafeTarget(algoState.targetInput, nums[0]));
  algoState.stepIndex = 0;
  renderPage();
}

function saveCurrentTrace() {
  if (currentPage === 'explorer') {
    updateLearning(saveExperimentRecord(learning, {
      title: `${TOPIC_LABELS[explorer.structure === 'bst' ? 'bst' : explorer.structure]} — ${explorer.trace.label}`,
      source: 'explorer',
      operationKey: explorer.trace.operationKey,
      summary: explorer.trace.summary,
      stepCount: explorer.trace.steps.length,
      steps: explorer.trace.steps,
    }));
  } else if (currentPage === 'algorithms') {
    updateLearning(saveExperimentRecord(learning, {
      title: algoState.trace.label,
      source: 'algorithms',
      operationKey: algoState.trace.operationKey,
      summary: algoState.trace.summary,
      stepCount: algoState.trace.steps.length,
      steps: algoState.trace.steps,
    }));
  }
  clearSaveToastTimer();
  savedJustNow = true;
  renderActiveTraceSection();
  saveToastTimer = setTimeout(() => {
    saveToastTimer = null;
    savedJustNow = false;
    if (currentPage === 'explorer' || currentPage === 'algorithms') {
      renderActiveTraceSection();
    }
  }, 1600);
}

function exportHistoryJson() {
  const blob = new Blob([JSON.stringify(learning, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'datamorph-learning-history.json';
  a.click();
  URL.revokeObjectURL(url);
}

// ---------- GLOBAL EVENT DELEGATION ----------

document.addEventListener('click', (e) => {
  if (!(e.target instanceof Element)) return;
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    navigate(navBtn.dataset.nav, {
      structure: navBtn.dataset.structure,
      algo: navBtn.dataset.algo,
      topic: navBtn.dataset.topic,
      filter: navBtn.dataset.filter,
    });
    return;
  }

  const topicBtn = e.target.closest('[data-topic-nav]');
  if (topicBtn) {
    const found = DASHBOARD_TOPICS.find((t) => t.key === topicBtn.dataset.topicNav);
    if (found) found.action();
    return;
  }

  if (e.target.closest('#mobile-menu-btn')) {
    setMobileMenu(!mobileMenuOpen);
    return;
  }

  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) return;
  const action = actionEl.dataset.action;

  switch (action) {
    case 'set-lang':
      setLanguage(actionEl.dataset.lang);
      break;
    case 'toggle-pseudo':
      showPseudo = !showPseudo;
      renderActiveTraceSection();
      break;
    case 'tt-reset':
      stopPlayback();
      setActiveStepIndex(0);
      renderActiveTraceSection();
      break;
    case 'tt-prev': {
      stopPlayback();
      const cur = getActiveTraceAndIndex();
      if (cur) setActiveStepIndex(Math.max(0, cur.stepIndex - 1));
      renderActiveTraceSection();
      break;
    }
    case 'tt-next': {
      stopPlayback();
      const cur = getActiveTraceAndIndex();
      if (cur) setActiveStepIndex(Math.min(cur.trace.steps.length - 1, cur.stepIndex + 1));
      renderActiveTraceSection();
      break;
    }
    case 'tt-play':
      if (isPlaying) {
        stopPlayback();
        renderActiveTraceSection();
      } else {
        startPlayback();
      }
      break;
    case 'tt-speed':
      speedMs = Number(actionEl.dataset.speed) || 750;
      if (isPlaying) startPlayback();
      else renderActiveTraceSection();
      break;
    case 'tt-save':
      saveCurrentTrace();
      break;
    case 'exp-struct':
      switchExplorerStructure(actionEl.dataset.struct);
      break;
    case 'exp-op':
      runExplorerOp(actionEl.dataset.op);
      break;
    case 'exp-reset-sample':
      resetExplorerSample();
      break;
    case 'algo-mode':
    case 'algo-select':
      switchAlgorithm(actionEl.dataset.algo);
      break;
    case 'algo-run':
      runAlgorithm();
      break;
    case 'algo-random':
      randomizeAlgoData();
      break;
    case 'graph-reset-preset':
      resetGraphPreset();
      break;
    case 'concept-cat': {
      conceptsState.category = actionEl.dataset.cat;
      const first = ALL_CONCEPT_KEYS.find((k) => conceptsState.category === 'all' || TOPIC_CONCEPTS[k].category === conceptsState.category);
      if (first) conceptsState.selectedId = first;
      renderPage();
      break;
    }
    case 'concept-select':
      conceptsState.selectedId = actionEl.dataset.topic;
      renderPage();
      break;
    case 'lab-group': {
      labState.groupFilter = actionEl.dataset.group;
      const first = ALL_CODE_KEYS.find((k) => labState.groupFilter === 'all' || CODE_LIBRARY[k].group === labState.groupFilter);
      if (first) labState.selectedKey = first;
      renderPage();
      break;
    }
    case 'lab-select':
      labState.selectedKey = actionEl.dataset.key;
      renderPage();
      break;
    case 'quiz-filter':
      practiceState.filter = actionEl.dataset.filter;
      renderPage();
      break;
    case 'quiz-answer': {
      const id = actionEl.dataset.id;
      const topic = actionEl.dataset.topic;
      if (!id || !topic) break;
      const optIdx = Number(actionEl.dataset.opt);
      const correctIdx = Number(actionEl.dataset.correct);
      updateLearning(recordChallengeAnswer(learning, id, topic, optIdx, optIdx === correctIdx));
      renderPage();
      break;
    }
    case 'quiz-retry': {
      const next = { ...learning.completedChallenges };
      delete next[actionEl.dataset.id];
      updateLearning({ ...learning, completedChallenges: next });
      renderPage();
      break;
    }
    case 'hist-export':
      exportHistoryJson();
      break;
    case 'hist-clear-ask':
      historyState.confirmClear = true;
      renderPage();
      break;
    case 'hist-clear-cancel':
      historyState.confirmClear = false;
      renderPage();
      break;
    case 'hist-clear-confirm':
      stopPlayback();
      clearSaveToastTimer();
      historyState.confirmClear = false;
      historyState.replayRecord = null;
      updateLearning(createInitialState());
      renderPage();
      break;
    case 'hist-replay': {
      stopPlayback();
      const found = learning.savedExperiments.find((r) => r.id === actionEl.dataset.id);
      if (found) {
        historyState.replayRecord = found;
        historyState.replayStep = 0;
        renderPage();
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      break;
    }
    case 'hist-close-replay':
      stopPlayback();
      historyState.replayRecord = null;
      renderPage();
      break;
    case 'hist-remove': {
      const id = actionEl.dataset.id;
      if (historyState.replayRecord?.id === id) {
        stopPlayback();
        historyState.replayRecord = null;
      }
      updateLearning({ ...learning, savedExperiments: learning.savedExperiments.filter((r) => r.id !== id) });
      renderPage();
      break;
    }
  }
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (!(t instanceof HTMLInputElement)) return;
  if (t.id === 'time-travel-scrubber') {
    stopPlayback();
    setActiveStepIndex(Number(t.value));
    renderActiveTraceSection();
    const scrubber = document.getElementById('time-travel-scrubber');
    if (scrubber) scrubber.focus({ preventScroll: true });
  } else if (t.id === 'bigo-n-slider') {
    labState.sampleN = Number(t.value);
    const valEl = document.getElementById('bigo-n-val');
    if (valEl) valEl.textContent = `n = ${labState.sampleN}`;
    const chartEl = document.getElementById('bigo-chart-container');
    if (chartEl) chartEl.innerHTML = renderComplexityChart(labState.sampleN);
  } else if (t.id === 'ds-value-input') {
    explorer.valueInput = t.value;
  } else if (t.id === 'ds-index-input') {
    explorer.indexInput = t.value;
  } else if (t.id === 'algo-dataset-input') {
    algoState.datasetInput = t.value;
  } else if (t.id === 'algo-target-input') {
    algoState.targetInput = t.value;
  } else if (t.id === 'graph-edges-input') {
    algoState.graphEdgesInput = t.value;
  }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (!(t instanceof HTMLSelectElement)) return;
  if (t.id === 'lab-primary-lang') {
    updateLearning({ ...learning, preferredLanguage: t.value });
    renderPage();
  } else if (t.id === 'lab-compare-lang') {
    labState.compareLang = t.value;
    renderPage();
  } else if (t.id === 'graph-preset-select') {
    resetGraphPreset(t.value);
  } else if (t.id === 'graph-start-select') {
    stopPlayback();
    algoState.graphStartNode = t.value;
    algoState.trace = buildAlgoTrace(algoState.selected, [], 0, algoState.graphData, algoState.graphStartNode);
    algoState.stepIndex = 0;
    renderPage();
  }
});

// Boot application
syncNavUI();
renderPage();
