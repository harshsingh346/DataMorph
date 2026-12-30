// Pure JS HTML & SVG renderers for DataMorph visualizers, code panel, Time-Travel bar, and Big-O chart

import { CODE_LIBRARY } from '../code-library.js';
import { MAX_LINEAR_SIZE } from '../data-structures/structures.js';
import { escapeHtml, highlightLineHtml } from '../syntax-highlight.js';

export const LANG_LIST = [
  { id: 'python', label: 'Python', short: 'Py' },
  { id: 'javascript', label: 'JavaScript', short: 'JS' },
  { id: 'c', label: 'C', short: 'C' },
  { id: 'cpp', label: 'C++', short: 'C++' },
];

const TAG_STYLE = {
  START: { cls: 'tag-start', label: 'Start' },
  COMPARE: { cls: 'tag-compare', label: 'Compare' },
  SWAP: { cls: 'tag-swap', label: 'Swap' },
  INSERT: { cls: 'tag-insert', label: 'Insert' },
  DELETE: { cls: 'tag-delete', label: 'Delete' },
  POINTER: { cls: 'tag-pointer', label: 'Pointer' },
  FOUND: { cls: 'tag-found', label: 'Found' },
  MISS: { cls: 'tag-miss', label: 'Not Found' },
  VISIT: { cls: 'tag-visit', label: 'Visit' },
  SORTED: { cls: 'tag-sorted', label: 'Sorted' },
  DONE: { cls: 'tag-done', label: 'Done' },
};

// ---------- SVG ICONS ----------
export const ICONS = {
  arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  listOrdered: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>',
  share2: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
  gitBranch: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
  barChart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  searchLg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  pause: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  skipBack: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/></svg>',
  skipForward: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>',
  rotateCcw: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
  bookmark: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  shuffle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
  arrowLeftRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
  plusCircle: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
  compass: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  network: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><line x1="7.3" y1="11" x2="16.7" y2="7"/><line x1="7.3" y1="13" x2="16.7" y2="17"/><line x1="19" y1="8.5" x2="19" y2="15.5"/></svg>',
};

// ---------- STACK ----------
export function renderStack(snapshot) {
  const { items = [], highlightIndex = null, actionIndex = null } = snapshot;
  const slots = Array.from({ length: MAX_LINEAR_SIZE }, (_, idx) => {
    const val = idx < items.length ? items[idx] : null;
    const isTop = idx === items.length - 1;
    const isHighlight = idx === highlightIndex;
    const isAction = idx === actionIndex;
    const cls = ['stack-slot'];
    if (val === null) cls.push('empty');
    else if (isAction) cls.push('is-action');
    else if (isHighlight) cls.push('is-highlight');

    return {
      idx,
      val,
      isTop,
      ptrHtml: `<div class="stack-ptr-cell ${isTop ? 'stack-ptr-top' : ''}">${isTop ? 'TOP →' : `[${idx}]`}</div>`,
      slotHtml: val !== null
        ? `<div class="${cls.join(' ')}"><span>${escapeHtml(val)}</span><span class="stack-badge">${isTop ? 'top' : `#${idx}`}</span></div>`
        : `<div class="${cls.join(' ')}">empty</div>`,
    };
  });

  const topLabel = items.length ? `${items.length - 1} (${escapeHtml(items[items.length - 1])})` : '-1 (empty)';

  return `
    <div class="viz-stage">
      <div class="stack-layout">
        <div class="stack-ptrs">${slots.map((s) => s.ptrHtml).join('')}</div>
        <div class="stack-chamber">${slots.map((s) => s.slotHtml).join('')}</div>
      </div>
      <div class="viz-caption">
        <span>size: ${items.length}/${MAX_LINEAR_SIZE}</span>
        <span class="sep">·</span>
        <span>top: ${topLabel}</span>
        <span class="sep">·</span>
        <span>LIFO</span>
      </div>
    </div>
  `;
}

// ---------- QUEUE ----------
export function renderQueue(snapshot) {
  const { items = [], highlightIndex = null, actionIndex = null } = snapshot;
  const cells = items.length === 0
    ? '<div style="width:220px;height:64px;display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:var(--text-dim);">Empty queue</div>'
    : items.map((val, idx) => {
        const isFront = idx === 0;
        const isRear = idx === items.length - 1;
        const isHighlight = idx === highlightIndex;
        const isAction = idx === actionIndex;
        const ptr = isFront && isRear ? 'FRONT/REAR' : isFront ? 'FRONT' : isRear ? 'REAR' : '';
        const boxCls = ['queue-box'];
        if (isAction) boxCls.push('is-action');
        else if (isHighlight) boxCls.push('is-highlight');
        return `
          <div class="queue-item">
            <div class="queue-ptr">${ptr}</div>
            <div class="${boxCls.join(' ')}">
              <strong>${escapeHtml(val)}</strong>
              <small>[${idx}]</small>
            </div>
          </div>
        `;
      }).join('');

  return `
    <div class="viz-stage">
      <div class="scroll-lane">
        <div class="queue-row">
          <div class="queue-end" style="color:var(--sky-text);text-align:right;">Dequeue<small>← front</small></div>
          <div class="queue-track">${cells}</div>
          <div class="queue-end" style="color:var(--emerald-text);">Enqueue<small>rear →</small></div>
        </div>
      </div>
      <div class="viz-caption">
        <span>size: ${items.length}/${MAX_LINEAR_SIZE}</span>
        <span class="sep">·</span>
        <span>front: ${items.length ? escapeHtml(items[0]) : 'NULL'}</span>
        <span class="sep">·</span>
        <span>rear: ${items.length ? escapeHtml(items[items.length - 1]) : 'NULL'}</span>
        <span class="sep">·</span>
        <span>FIFO</span>
      </div>
    </div>
  `;
}

// ---------- LINKED LIST ----------
export function renderLinkedList(snapshot) {
  const {
    items = [],
    highlightIndex = null,
    currentIndex = null,
    prevIndex = null,
    foundIndex = null,
    visitedIndices = [],
    edgeHighlight = null,
    newValue = null,
  } = snapshot;

  const newBanner = newValue !== null
    ? `<div class="ll-new-banner">Allocated new node <span class="ll-new-chip">[ ${escapeHtml(newValue)} | • ]</span></div>`
    : '';

  if (items.length === 0) {
    return `
      <div class="viz-stage">
        ${newBanner}
        <div class="ll-row">
          <span class="ll-head">HEAD →</span>
          <span class="ll-null">NULL</span>
        </div>
        <div class="viz-caption">
          <span>nodes: 0</span>
          <span class="sep">·</span>
          <span>head: NULL</span>
        </div>
      </div>
    `;
  }

  const visitedSet = new Set(visitedIndices);
  const nodesHtml = items.map((val, idx) => {
    const isCurrent = idx === currentIndex;
    const isFound = idx === foundIndex;
    const isHighlight = idx === highlightIndex;
    const isPrev = idx === prevIndex;
    const isVisited = visitedSet.has(idx);
    const edgeActive = edgeHighlight && edgeHighlight[0] === idx && edgeHighlight[1] === idx + 1;

    const nodeCls = ['ll-node'];
    if (isFound) nodeCls.push('is-found');
    else if (isCurrent) nodeCls.push('is-current');
    else if (isHighlight) nodeCls.push('is-highlight');
    else if (isPrev) nodeCls.push('is-prev');
    else if (isVisited) nodeCls.push('is-visited');

    const ptrLabel = isCurrent ? 'curr' : isPrev ? 'prev' : isFound ? 'found' : '';
    const ptrColor = isFound ? 'var(--emerald-text)' : isPrev ? 'var(--amber-text)' : 'var(--pearl)';
    const stroke = edgeActive ? '#f3f1ea' : '#635e55';
    const marker = edgeActive ? 'arrow-active' : 'arrow-muted';

    return `
      <div class="ll-node-wrap">
        <div class="ll-ptr-lbl" style="color:${ptrColor};">${ptrLabel}</div>
        <div class="${nodeCls.join(' ')}">
          <div class="ll-val">${escapeHtml(val)}</div>
          <div class="ll-next">•</div>
        </div>
        <div class="ll-idx">[${idx}]</div>
      </div>
      <svg width="34" height="20" viewBox="0 0 34 20" style="flex-shrink:0;" aria-hidden="true">
        <line x1="0" y1="10" x2="27" y2="10" stroke="${stroke}" stroke-width="${edgeActive ? 2.5 : 1.75}" marker-end="url(#${marker})" />
      </svg>
    `;
  }).join('');

  return `
    <div class="viz-stage">
      ${newBanner}
      <div class="scroll-lane">
        <div class="ll-row">
          <div class="ll-head">HEAD →</div>
          <svg width="0" height="0" style="position:absolute;" aria-hidden="true">
            <defs>
              <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#635e55" />
              </marker>
              <marker id="arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f3f1ea" />
              </marker>
            </defs>
          </svg>
          ${nodesHtml}
          <div class="ll-null">NULL</div>
        </div>
      </div>
      <div class="viz-caption">
        <span>nodes: ${items.length}/${MAX_LINEAR_SIZE}</span>
        <span class="sep">·</span>
        <span>head: ${escapeHtml(items[0])}</span>
        <span class="sep">·</span>
        <span>tail: ${escapeHtml(items[items.length - 1])}</span>
      </div>
    </div>
  `;
}

// ---------- BINARY SEARCH TREE ----------
function layoutBST(root) {
  const nodes = [];
  const edges = [];
  let maxDepth = 0;

  const visit = (node, depth, x, spread) => {
    if (!node) return;
    if (depth > maxDepth) maxDepth = depth;
    const y = 44 + depth * 68;
    nodes.push({ value: node.value, x, y });
    if (node.left) {
      const lx = x - spread;
      const ly = 44 + (depth + 1) * 68;
      edges.push({ x1: x, y1: y, x2: lx, y2: ly, from: node.value, to: node.left.value });
      visit(node.left, depth + 1, lx, Math.max(spread / 2, 30));
    }
    if (node.right) {
      const rx = x + spread;
      const ry = 44 + (depth + 1) * 68;
      edges.push({ x1: x, y1: y, x2: rx, y2: ry, from: node.value, to: node.right.value });
      visit(node.right, depth + 1, rx, Math.max(spread / 2, 30));
    }
  };

  visit(root, 0, 320, 140);
  const xs = nodes.map((n) => n.x);
  const minX = Math.min(0, ...xs.map((x) => x - 36));
  const maxX = Math.max(640, ...xs.map((x) => x + 36));
  return { nodes, edges, viewX: minX, viewWidth: maxX - minX, height: Math.max(250, 94 + maxDepth * 68) };
}

export function renderBST(snapshot) {
  const {
    root = null,
    activeValue = null,
    foundValue = null,
    insertedValue = null,
    deletedValue = null,
    pathValues = [],
    visitedValues = [],
    traversalOutput = [],
  } = snapshot;

  if (!root) {
    return `
      <div class="viz-stage">
        <div class="viz-empty">Tree is empty. Insert a number to create the root node.</div>
      </div>
    `;
  }

  const { nodes, edges, viewX, viewWidth, height } = layoutBST(root);
  const pathSet = new Set(pathValues);
  const visitedSet = new Set(visitedValues);

  const edgesHtml = edges.map((e) => {
    const onPath = pathSet.has(e.from) && pathSet.has(e.to);
    return `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="${onPath ? '#f3f1ea' : '#3a3a3a'}" stroke-width="${onPath ? 2.5 : 1.75}" />`;
  }).join('');

  const nodesHtml = nodes.map((n) => {
    let fill = '#1a1a1a';
    let stroke = '#4a463f';
    let textColor = '#f3f1ea';
    if (n.value === deletedValue) {
      fill = '#7a333c'; stroke = '#ebb0b5'; textColor = '#f3f1ea';
    } else if (n.value === foundValue || n.value === insertedValue) {
      fill = '#264734'; stroke = '#a8d5b8'; textColor = '#f3f1ea';
    } else if (n.value === activeValue) {
      fill = '#f3f1ea'; stroke = '#f3f1ea'; textColor = '#080808';
    } else if (visitedSet.has(n.value)) {
      fill = '#182b20'; stroke = '#a8d5b8'; textColor = '#c9e6d3';
    } else if (pathSet.has(n.value)) {
      fill = '#2b2926'; stroke = '#f3f1ea'; textColor = '#f3f1ea';
    }
    return `
      <g>
        <circle cx="${n.x}" cy="${n.y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="2" />
        <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="${textColor}" font-family="'IBM Plex Mono', monospace" font-size="13" font-weight="600">${escapeHtml(n.value)}</text>
      </g>
    `;
  }).join('');

  const outputHtml = traversalOutput.length > 0
    ? `<div class="bst-output">Traversal output:<strong>${escapeHtml(traversalOutput.join(' → '))}</strong></div>`
    : '';

  return `
    <div class="viz-stage">
      <svg viewBox="${viewX} 0 ${viewWidth} ${height}" class="bst-svg" role="img" aria-label="Binary Search Tree diagram">
        ${edgesHtml}
        ${nodesHtml}
      </svg>
      ${outputHtml}
    </div>
  `;
}

export function renderGraph(snapshot, comparisons = 0, updates = 0) {
  if (!snapshot) return '<div class="viz-stage"><div class="viz-empty">Run a graph algorithm to begin.</div></div>';
  const {
    algoMode = 'dfs',
    nodes = [],
    edges = [],
    positions = {},
    startNode = null,
    activeNode = null,
    visitedNodes = [],
    frontierNodes = [],
    activeEdge = null,
    treeEdges = [],
    rejectedEdge = null,
    structureLabel = '',
    structureItems = [],
    methodOp = '',
    methodDetail = '',
    affectedNodes = [],
    levelMap = null,
    order = [],
    distTable = [],
    mstEdges = [],
    totalWeight = 0,
    matrix = null,
    pivotK = null,
    checkI = null,
    checkJ = null,
    updatedCell = null,
  } = snapshot;

  const visitedSet = new Set(visitedNodes);
  const frontierSet = new Set(frontierNodes);
  const treeEdgeSet = new Set(treeEdges);

  const edgeKeyOf = (u, v) => (u < v ? `${u}-${v}` : `${v}-${u}`);
  const showWeights = algoMode === 'dijkstra' || algoMode === 'prim' || algoMode === 'floyd-warshall';

  const edgesHtml = edges.map((e) => {
    const p1 = positions[e.u] || { x: 0, y: 0 };
    const p2 = positions[e.v] || { x: 0, y: 0 };
    const ek = edgeKeyOf(e.u, e.v);
    const isActive = ek === activeEdge;
    const isTree = treeEdgeSet.has(ek);
    const isRejected = ek === rejectedEdge;

    let stroke = '#383633';
    let strokeWidth = 1.75;
    let dash = '';
    if (isActive) { stroke = '#f3f1ea'; strokeWidth = 3; }
    else if (isTree) { stroke = '#a8d5b8'; strokeWidth = 2.75; }
    else if (isRejected) { stroke = '#c96f77'; strokeWidth = 2; dash = 'stroke-dasharray="5 4"'; }

    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    // Slight perpendicular offset for diagonal/crossed edge readability
    const ox = (Math.abs(dx) > 40 && Math.abs(dy) > 40) ? (-dy / len) * 10 : 0;
    const oy = (Math.abs(dx) > 40 && Math.abs(dy) > 40) ? (dx / len) * 10 : 0;
    const lx = mx + ox;
    const ly = my + oy;

    const weightHtml = showWeights
      ? `
        <g>
          <rect x="${(lx - 11).toFixed(1)}" y="${(ly - 9).toFixed(1)}" width="22" height="18" rx="4" fill="#0b0b0b" stroke="${isActive ? '#f3f1ea' : isTree ? '#a8d5b8' : '#3a3a3a'}" stroke-width="1" />
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" fill="${isActive ? '#f3f1ea' : isTree ? '#a8d5b8' : '#b5afa3'}" font-family="'IBM Plex Mono', monospace" font-size="11" font-weight="600">${e.weight}</text>
        </g>
      `
      : '';

    return `
      <g>
        <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${stroke}" stroke-width="${strokeWidth}" ${dash} />
        ${weightHtml}
      </g>
    `;
  }).join('');

  const nodesHtml = nodes.map((id) => {
    const p = positions[id] || { x: 300, y: 150 };
    const isActive = id === activeNode;
    const isVisited = visitedSet.has(id);
    const isFrontier = frontierSet.has(id);
    const isStart = id === startNode;

    let fill = '#181818';
    let stroke = '#524e46';
    let textColor = '#f3f1ea';
    if (isActive) {
      fill = '#f3f1ea'; stroke = '#f3f1ea'; textColor = '#080808';
    } else if (isVisited) {
      fill = '#264734'; stroke = '#a8d5b8'; textColor = '#f3f1ea';
    } else if (isFrontier) {
      fill = '#2d281d'; stroke = '#e2c58a'; textColor = '#e2c58a';
    }

    const startRing = isStart
      ? `<circle cx="${p.x}" cy="${p.y}" r="25" fill="none" stroke="rgba(243,241,234,0.45)" stroke-dasharray="3 3" stroke-width="1.25" />`
      : '';
    const subTag = algoMode === 'floyd-warshall' && activeNode === id
      ? `<text x="${p.x}" y="${p.y - 27}" text-anchor="middle" fill="#f3f1ea" font-family="'IBM Plex Mono', monospace" font-size="10" font-weight="600">pivot k</text>`
      : isStart
        ? `<text x="${p.x}" y="${p.y - 29}" text-anchor="middle" fill="#b5afa3" font-family="'IBM Plex Mono', monospace" font-size="9.5" font-weight="600">SRC</text>`
        : '';

    const levelTag = algoMode === 'bfs' && levelMap && levelMap[id] !== undefined
      ? `<text x="${p.x}" y="${p.y + 33}" text-anchor="middle" fill="${isActive ? '#f3f1ea' : '#9c968b'}" font-family="'IBM Plex Mono', monospace" font-size="9.5" font-weight="600">L${levelMap[id]}</text>`
      : '';

    return `
      <g>
        ${startRing}
        ${subTag}
        <circle cx="${p.x}" cy="${p.y}" r="20" fill="${fill}" stroke="${stroke}" stroke-width="2" />
        <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" fill="${textColor}" font-family="'IBM Plex Mono', monospace" font-size="14" font-weight="600">${escapeHtml(id)}</text>
        ${levelTag}
      </g>
    `;
  }).join('');

  let auxHtml = '';
  if (algoMode === 'dfs') {
    const topIdx = structureItems.length - 1;
    const opCls = methodOp === 'PUSH' ? 'is-push' : methodOp === 'POP' ? 'is-pop' : methodOp === 'SKIP' ? 'is-skip' : 'is-done';
    const opBadgeHtml = methodOp
      ? `<span class="graph-op-badge ${opCls}">${escapeHtml(methodOp)}</span>`
      : '';
    const stackFramesHtml = structureItems.length
      ? [...structureItems].reverse().map((item, revIdx) => {
        const realIdx = topIdx - revIdx;
        const isTop = revIdx === 0;
        const isDupVisited = visitedSet.has(item);
        const frameCls = ['graph-stack-frame'];
        if (isTop) frameCls.push('is-top');
        if (isDupVisited) frameCls.push('is-dup');
        const rightHint = isTop
          ? '<span class="graph-frame-ptr">← TOP</span>'
          : isDupVisited
            ? '<span class="graph-frame-dup">visited</span>'
            : `<span class="graph-frame-idx">[${realIdx}]</span>`;
        return `
          <div class="${frameCls.join(' ')}">
            <span class="graph-frame-val">${escapeHtml(item)}</span>
            ${rightHint}
          </div>
        `;
      }).join('')
      : '<div class="graph-stack-empty">Stack is empty</div>';
    const orderChipsHtml = order.length
      ? order.map((node, i) => `<span class="graph-order-chip">${escapeHtml(node)}${i < order.length - 1 ? '<span class="graph-order-sep">→</span>' : ''}</span>`).join('')
      : '<span class="graph-empty-note">—</span>';
    auxHtml = `
      <div class="graph-aux-grid graph-aux-stack-layout">
        <div class="graph-aux-box">
          <div class="graph-aux-head">
            <span class="graph-aux-label" style="margin-bottom:0;">${escapeHtml(structureLabel || 'LIFO Stack')} · ${structureItems.length}</span>
            ${opBadgeHtml}
          </div>
          ${methodDetail ? `<div class="graph-op-detail">${escapeHtml(methodDetail)}</div>` : ''}
          <div class="graph-stack-tower" aria-label="DFS LIFO Stack">
            ${stackFramesHtml}
            <div class="graph-stack-base">BOTTOM</div>
          </div>
        </div>
        <div class="graph-aux-box">
          <div class="graph-aux-head">
            <span class="graph-aux-label" style="margin-bottom:0;">DFS traversal order</span>
            <span class="mono graph-aux-count">${order.length} / ${nodes.length}</span>
          </div>
          <div class="graph-order-flow">${orderChipsHtml}</div>
          <div class="graph-method-note">LIFO rule: Last node pushed is the next node popped and expanded.</div>
        </div>
      </div>
    `;
  } else if (algoMode === 'bfs') {
    const affectedSet = new Set(affectedNodes);
    const opCls = methodOp === 'ENQUEUE' ? 'is-push' : methodOp === 'DEQUEUE' ? 'is-pop' : 'is-done';
    const opBadgeHtml = methodOp
      ? `<span class="graph-op-badge ${opCls}">${escapeHtml(methodOp)}</span>`
      : '';
    const queueCellsHtml = structureItems.length
      ? structureItems.map((item, idx) => {
        const isFront = idx === 0;
        const isRear = idx === structureItems.length - 1;
        const isNew = methodOp === 'ENQUEUE' && isRear && affectedSet.has(item);
        const cellCls = ['graph-queue-cell'];
        if (isFront) cellCls.push('is-front');
        if (isNew) cellCls.push('is-new');
        const lvl = levelMap && levelMap[item] !== undefined ? `<span class="graph-cell-lvl">L${levelMap[item]}</span>` : '';
        const tag = isFront && isRear ? 'F · R' : isFront ? 'FRONT' : isRear ? 'REAR' : '';
        return `
          <div class="${cellCls.join(' ')}">
            ${tag ? `<span class="graph-cell-tag">${tag}</span>` : '<span class="graph-cell-tag">&nbsp;</span>'}
            <span class="graph-cell-val">${escapeHtml(item)}</span>
            ${lvl}
          </div>
        `;
      }).join('')
      : '<div class="graph-queue-empty">Queue is empty</div>';
    const orderChipsHtml = order.length
      ? order.map((node, i) => {
        const lvl = levelMap && levelMap[node] !== undefined ? `<span class="graph-level-pill">L${levelMap[node]}</span>` : '';
        return `<span class="graph-order-chip">${escapeHtml(node)}${lvl}${i < order.length - 1 ? '<span class="graph-order-sep">→</span>' : ''}</span>`;
      }).join('')
      : '<span class="graph-empty-note">—</span>';
    auxHtml = `
      <div class="graph-aux-grid graph-aux-queue-layout">
        <div class="graph-aux-box" style="grid-column:1 / -1;">
          <div class="graph-aux-head">
            <span class="graph-aux-label" style="margin-bottom:0;">${escapeHtml(structureLabel || 'FIFO Queue')} · ${structureItems.length}</span>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              ${methodDetail ? `<span class="graph-op-detail" style="margin:0;">${escapeHtml(methodDetail)}</span>` : ''}
              ${opBadgeHtml}
            </div>
          </div>
          <div class="graph-queue-lane" aria-label="BFS FIFO Queue">
            <span class="graph-lane-end">← dequeue</span>
            <div class="graph-queue-track">${queueCellsHtml}</div>
            <span class="graph-lane-end">enqueue ←</span>
          </div>
        </div>
        <div class="graph-aux-box" style="grid-column:1 / -1;">
          <div class="graph-aux-head">
            <span class="graph-aux-label" style="margin-bottom:0;">BFS level-order traversal</span>
            <span class="mono graph-aux-count">${order.length} / ${nodes.length} · FIFO</span>
          </div>
          <div class="graph-order-flow">${orderChipsHtml}</div>
        </div>
      </div>
    `;
  } else if (algoMode === 'dijkstra') {
    const rows = distTable.map((row) => `
      <tr class="${row.node === activeNode ? 'is-active-row' : visitedSet.has(row.node) ? 'is-settled-row' : ''}">
        <td class="mono" style="font-weight:600;">${escapeHtml(row.node)}</td>
        <td class="mono tabular">${escapeHtml(row.dist)}</td>
        <td class="mono">${escapeHtml(row.prev)}</td>
      </tr>
    `).join('');
    auxHtml = `
      <div class="graph-table-wrap">
        <table class="graph-dist-table">
          <thead>
            <tr><th>Node</th><th>dist[${escapeHtml(startNode || 'A')} → v]</th><th>Prev</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  } else if (algoMode === 'prim') {
    const chips = mstEdges.length
      ? mstEdges.map((e) => `<span class="graph-token is-mst">${escapeHtml(e.u)}–${escapeHtml(e.v)} (${e.weight})</span>`).join('')
      : '<span class="graph-empty-note">No edges added yet</span>';
    auxHtml = `
      <div class="graph-aux-grid">
        <div class="graph-aux-box" style="grid-column:1 / -1;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <span class="graph-aux-label" style="margin-bottom:0;">MST edges (${mstEdges.length} / ${Math.max(0, nodes.length - 1)})</span>
            <span class="mono tabular" style="font-size:0.75rem;font-weight:600;color:var(--emerald-text);">Total weight: ${totalWeight}</span>
          </div>
          <div class="graph-token-row">${chips}</div>
        </div>
      </div>
    `;
  } else if (algoMode === 'floyd-warshall' && matrix) {
    const headerCells = nodes.map((id, idx) => `<th class="${idx === pivotK ? 'is-pivot-hdr' : ''}">${escapeHtml(id)}</th>`).join('');
    const bodyRows = matrix.map((row, i) => {
      const cells = row.map((val, j) => {
        const isUpd = updatedCell && updatedCell[0] === i && updatedCell[1] === j;
        const isTarget = checkI === i && checkJ === j;
        const isVia = pivotK !== null && ((i === checkI && j === pivotK) || (i === pivotK && j === checkJ));
        const isPivotLine = pivotK !== null && (i === pivotK || j === pivotK);
        const cls = [];
        if (isUpd) cls.push('is-updated');
        else if (isTarget) cls.push('is-checking');
        else if (isVia) cls.push('is-via');
        else if (isPivotLine) cls.push('is-pivot');
        else if (i === j) cls.push('is-diag');
        return `<td class="${cls.join(' ')}">${escapeHtml(val)}</td>`;
      }).join('');
      return `<tr><th class="${i === pivotK ? 'is-pivot-hdr' : ''}">${escapeHtml(nodes[i])}</th>${cells}</tr>`;
    }).join('');
    auxHtml = `
      <div class="graph-aux-box" style="width:100%;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
          <span class="graph-aux-label" style="margin-bottom:0;">All-pairs distance matrix <span class="graph-math-sym">D[i][j]</span></span>
          <span class="mono" style="font-size:0.7rem;color:var(--text-muted);">${pivotK !== null ? `pivot k = ${escapeHtml(nodes[pivotK])}` : 'D[i][j] = min(D[i][j], D[i][k] + D[k][j])'}</span>
        </div>
        <div class="graph-table-wrap">
          <table class="fw-matrix">
            <thead><tr><th>i \\ j</th>${headerCells}</tr></thead>
            <tbody>${bodyRows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  const statRight = algoMode === 'floyd-warshall'
    ? `<span>Checks: <strong style="color:var(--text);">${comparisons}</strong></span><span class="sep">·</span><span>Updates: <strong style="color:var(--emerald-text);">${updates}</strong></span>`
    : algoMode === 'prim'
      ? `<span>Checked: <strong style="color:var(--text);">${comparisons}</strong></span><span class="sep">·</span><span>MST Weight: <strong style="color:var(--emerald-text);">${totalWeight}</strong></span>`
      : `<span>Ops: <strong style="color:var(--text);">${comparisons}</strong></span>`;

  return `
    <div class="graph-stage">
      <div class="array-legend-bar">
        <div class="legend-items">
          <span class="legend-item"><span class="swatch" style="background:#f3f1ea;"></span>Active / Pivot</span>
          <span class="legend-item"><span class="swatch" style="background:#e2c58a;"></span>Frontier</span>
          <span class="legend-item"><span class="swatch" style="background:#a8d5b8;"></span>Visited / MST</span>
          ${algoMode === 'dijkstra' ? '<span class="legend-item"><span class="swatch" style="background:#c96f77;"></span>No Improvement</span>' : ''}
        </div>
        <div class="mono tabular" style="display:flex;align-items:center;gap:12px;">${statRight}</div>
      </div>
      <div class="graph-svg-wrap">
        <svg viewBox="0 0 600 300" class="graph-svg" role="img" aria-label="Weighted graph diagram">
          ${edgesHtml}
          ${nodesHtml}
        </svg>
      </div>
      ${auxHtml}
    </div>
  `;
}

export function renderStructureSnapshot(snapshot) {
  if (!snapshot) return '<div class="viz-stage"><div class="viz-empty">Run an operation to begin.</div></div>';
  switch (snapshot.kind) {
    case 'stack': return renderStack(snapshot);
    case 'queue': return renderQueue(snapshot);
    case 'linked-list': return renderLinkedList(snapshot);
    case 'bst': return renderBST(snapshot);
    case 'graph': return renderGraph(snapshot);
    default: return renderStack({ items: [] });
  }
}

// ---------- ARRAY BAR VISUALIZER ----------
export function renderArrayBars(snapshot, comparisons = 0, swaps = 0, mode = 'sorting') {
  const {
    items = [],
    compareIndices = [],
    swapIndices = [],
    sortedIndices = [],
    activeIndices = [],
    foundIndex = null,
    searchRange = null,
    midIndex = null,
  } = snapshot || {};

  const maxAbs = Math.max(1, ...items.map((v) => Math.abs(v)));
  const minVal = Math.min(0, ...items);

  const legendItems = mode === 'sorting'
    ? `
      <span class="legend-item"><span class="swatch" style="background:#e2c58a;"></span>Compare</span>
      <span class="legend-item"><span class="swatch" style="background:#c96f77;"></span>Swap</span>
      <span class="legend-item"><span class="swatch" style="background:#f3f1ea;"></span>Key / Min</span>
      <span class="legend-item"><span class="swatch" style="background:#a8d5b8;"></span>Sorted</span>
    `
    : `
      <span class="legend-item"><span class="swatch" style="background:#f3f1ea;"></span>Mid / Active</span>
      <span class="legend-item"><span class="swatch" style="background:#e2c58a;"></span>Checking</span>
      <span class="legend-item"><span class="swatch" style="background:#a8d5b8;"></span>Found</span>
    `;

  const barsHtml = items.map((val, idx) => {
    const isFound = idx === foundIndex;
    const isSwap = swapIndices.includes(idx);
    const isCompare = compareIndices.includes(idx);
    const isSorted = sortedIndices.includes(idx);
    const isActive = activeIndices.includes(idx);
    const isMid = idx === midIndex;
    const inRange = searchRange ? idx >= searchRange[0] && idx <= searchRange[1] : null;

    const barCls = ['bar-rect'];
    let tag = '';
    if (isFound) { barCls.push('is-found'); tag = 'MATCH'; }
    else if (isSwap) { barCls.push('is-swap'); tag = 'SWAP'; }
    else if (isCompare) { barCls.push('is-compare'); tag = 'CMP'; }
    else if (isMid) { barCls.push('is-mid'); tag = 'MID'; }
    else if (isActive) { barCls.push('is-active'); tag = 'KEY'; }
    else if (isSorted) { barCls.push('is-sorted'); }
    else if (inRange === true) { barCls.push('is-inrange'); }
    else if (inRange === false) { barCls.push('is-outrange'); }

    const isLow = searchRange && searchRange[0] === idx;
    const isHigh = searchRange && searchRange[1] === idx;
    const bound = isLow && isHigh ? 'L/H' : isLow ? 'LOW' : isHigh ? 'HIGH' : '';

    const normalized = minVal < 0
      ? Math.max(16, Math.round(((val - minVal) / (maxAbs - minVal + 1)) * 100))
      : Math.max(14, Math.round((Math.abs(val) / maxAbs) * 100));
    const pxHeight = Math.round((normalized / 100) * 165);

    return `
      <div class="bar-col">
        <div class="bar-tag">${tag}</div>
        <div class="bar-val">${escapeHtml(val)}</div>
        <div class="${barCls.join(' ')}" style="height:${pxHeight}px;"></div>
        <div class="bar-idx">[${idx}]</div>
        <div class="bar-bound">${bound}</div>
      </div>
    `;
  }).join('');

  const swapsStat = mode === 'sorting'
    ? `<span class="sep">·</span><span>Swaps: <strong style="color:var(--text);">${swaps}</strong></span>`
    : '';
  const rangeNote = searchRange
    ? `<div class="array-range-note">Active search range: [ ${searchRange[0]} .. ${searchRange[1]} ]</div>`
    : '';

  return `
    <div class="array-stage">
      <div class="array-legend-bar">
        <div class="legend-items">${legendItems}</div>
        <div class="mono tabular" style="display:flex;align-items:center;gap:12px;">
          <span>Comparisons: <strong style="color:var(--text);">${comparisons}</strong></span>
          ${swapsStat}
        </div>
      </div>
      <div class="bars-row">${barsHtml}</div>
      ${rangeNote}
    </div>
  `;
}

// ---------- CODE EXECUTION PANEL ----------
export function renderCodePanel({ operationKey, language, showPseudo, activeLine = null, variables = [], stepTitle = '' }) {
  const entry = CODE_LIBRARY[operationKey];
  if (!entry) return '';
  const lines = entry.code[language].split('\n');

  const langTabs = LANG_LIST.map((l) => `
    <button type="button" role="tab" aria-selected="${!showPseudo && language === l.id}" class="tab-btn tab-btn-subtle ${!showPseudo && language === l.id ? 'active' : ''}" data-action="set-lang" data-lang="${l.id}">
      ${l.label}
    </button>
  `).join('');

  const bodyHtml = showPseudo
    ? `<pre class="pseudo-pre">${escapeHtml(entry.pseudocode)}</pre>`
    : lines.map((line, idx) => {
        const lineNo = idx + 1;
        const isActive = activeLine === lineNo;
        return `
          <div class="code-line ${isActive ? 'active' : ''}">
            <span class="code-arrow">${isActive ? '▶' : ''}</span>
            <span class="code-ln">${lineNo}</span>
            <span class="code-text">${highlightLineHtml(line, language)}</span>
          </div>
        `;
      }).join('');

  const varsHtml = variables.length > 0
    ? `
      <div class="vars-bar">
        <div class="vars-head">
          <span>Active state</span>
          ${stepTitle ? `<span style="color:var(--sky-text);">${escapeHtml(stepTitle)}</span>` : ''}
        </div>
        <div class="vars-list">
          ${variables.map((v) => `<span class="var-item"><span>${escapeHtml(v.name)} = </span><span>${escapeHtml(v.value)}</span></span>`).join('')}
        </div>
      </div>
    `
    : '';

  return `
    <div class="code-panel">
      <div class="code-toolbar">
        <div class="tab-group tab-group-dark" role="tablist" aria-label="Programming language">${langTabs}</div>
        <button type="button" class="tab-btn tab-btn-subtle ${showPseudo ? 'active' : ''}" style="border:1px solid var(--border-strong);border-radius:6px;" data-action="toggle-pseudo">
          ${showPseudo ? 'Showing Pseudo' : 'Pseudocode'}
        </button>
      </div>
      <div class="code-meta">
        <span class="code-meta-title">${escapeHtml(entry.title)}</span>
        <span class="mono">${activeLine && !showPseudo ? `Line ${activeLine}` : `${escapeHtml(language)}`}</span>
      </div>
      <div class="code-body">${bodyHtml}</div>
      ${varsHtml}
      <div class="complexity-foot">
        <span>Best <strong style="color:var(--emerald-text);">${escapeHtml(entry.complexity.best)}</strong></span>
        <span class="sep">·</span>
        <span>Avg <strong style="color:var(--text);">${escapeHtml(entry.complexity.average)}</strong></span>
        <span class="sep">·</span>
        <span>Worst <strong style="color:var(--rose-text);">${escapeHtml(entry.complexity.worst)}</strong></span>
        <span class="sep">·</span>
        <span>Space <strong style="color:var(--sky-text);">${escapeHtml(entry.complexity.space)}</strong></span>
      </div>
    </div>
  `;
}

// ---------- TIME-TRAVEL BAR ----------
export function renderTimeTravelBar({ steps, currentIndex, isPlaying, speedMs, savedJustNow, showSave }) {
  const total = steps.length;
  const current = steps[currentIndex];
  if (!current) return '';
  const tagMeta = TAG_STYLE[current.tag] || TAG_STYLE.START;

  const speeds = [
    { label: '0.5×', ms: 1350 },
    { label: '1×', ms: 750 },
    { label: '1.5×', ms: 480 },
    { label: '2×', ms: 260 },
  ];

  const saveBtn = showSave
    ? `<button type="button" class="btn btn-sm ${savedJustNow ? 'btn-saved' : 'btn-outline'}" data-action="tt-save">
        ${savedJustNow ? `${ICONS.check} Saved` : `${ICONS.bookmark} Save Trace`}
      </button>`
    : '';

  return `
    <div class="card tt-card" aria-label="Time-Travel Visualizer controller">
      <div class="tt-top">
        <div>
          <div class="tt-tag-row">
            <span class="${tagMeta.cls}">${tagMeta.label}</span>
            <span class="sep">·</span>
            <span style="color:var(--text);">${escapeHtml(current.title)}</span>
          </div>
          <p class="tt-explanation">${escapeHtml(current.explanation)}</p>
        </div>
        <div class="tt-right">
          <span class="mono tabular" data-testid="step-counter" style="font-size:0.75rem;font-weight:600;color:var(--text-secondary);">
            Step ${currentIndex + 1} / ${total}
          </span>
          ${saveBtn}
        </div>
      </div>

      <input id="time-travel-scrubber" type="range" min="0" max="${Math.max(0, total - 1)}" value="${currentIndex}" class="tt-scrubber" aria-label="Time-Travel step scrubber" />

      <div class="tt-controls">
        <div class="tt-btns">
          <button type="button" class="btn btn-sm btn-outline" data-action="tt-reset" aria-label="Reset to first step" ${currentIndex === 0 && !isPlaying ? 'disabled' : ''}>
            ${ICONS.rotateCcw} Reset
          </button>
          <button type="button" class="btn btn-sm btn-outline" data-action="tt-prev" aria-label="Previous step" ${currentIndex === 0 ? 'disabled' : ''}>
            ${ICONS.skipBack} Prev
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="tt-play" aria-label="${isPlaying ? 'Pause animation' : 'Play animation'}">
            ${isPlaying ? `${ICONS.pause} Pause` : `${ICONS.play} Play`}
          </button>
          <button type="button" class="btn btn-sm btn-outline" data-action="tt-next" aria-label="Next step" ${currentIndex >= total - 1 ? 'disabled' : ''}>
            Next ${ICONS.skipForward}
          </button>
        </div>

        <div class="speed-wrap">
          <span>Speed</span>
          <div class="tab-group tab-group-dark">
            ${speeds.map((s) => `
              <button type="button" class="tab-btn tab-btn-subtle mono tabular ${speedMs === s.ms ? 'active' : ''}" data-action="tt-speed" data-speed="${s.ms}">
                ${s.label}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ---------- COMPLEXITY CHART ----------
const CURVES = [
  { id: 'o1', label: 'O(1)', color: '#a8d5b8', fn: () => 1 },
  { id: 'ologn', label: 'O(log n)', color: '#f3f1ea', fn: (n) => Math.log2(Math.max(1, n)) },
  { id: 'on', label: 'O(n)', color: '#e2c58a', fn: (n) => n },
  { id: 'onlogn', label: 'O(n log n)', color: '#b5afa3', fn: (n) => n * Math.log2(Math.max(1, n)) },
  { id: 'on2', label: 'O(n²)', color: '#ebb0b5', fn: (n) => n * n },
];

export function renderComplexityChart(sampleN) {
  const width = 640;
  const height = 240;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxN = 32;
  const maxY = 1024;

  const toX = (n) => padL + ((n - 1) / (maxN - 1)) * plotW;
  const toY = (v) => padT + plotH - Math.min(1, v / maxY) * plotH;

  const gridLines = [0, 256, 512, 768, 1024].map((v) => `
    <g>
      <line x1="${padL}" y1="${toY(v)}" x2="${width - padR}" y2="${toY(v)}" stroke="#262626" stroke-width="1" />
      <text x="${padL - 8}" y="${toY(v) + 4}" text-anchor="end" fill="#7b766c" font-family="'IBM Plex Mono', monospace" font-size="10">${v}</text>
    </g>
  `).join('');

  const paths = CURVES.map((c) => {
    const pts = [];
    for (let n = 1; n <= maxN; n++) {
      pts.push(`${n === 1 ? 'M' : 'L'} ${toX(n).toFixed(1)} ${toY(c.fn(n)).toFixed(1)}`);
    }
    return `
      <g>
        <path d="${pts.join(' ')}" fill="none" stroke="${c.color}" stroke-width="2.25" />
        <circle cx="${toX(sampleN).toFixed(1)}" cy="${toY(c.fn(sampleN)).toFixed(1)}" r="4.5" fill="${c.color}" stroke="#080808" stroke-width="1.5" />
      </g>
    `;
  }).join('');

  const readout = CURVES.map((c) => {
    const val = Math.round(c.fn(sampleN) * 10) / 10;
    return `
      <div>
        <div class="chart-stat-name"><span class="dot" style="background:${c.color};"></span>${c.label}</div>
        <div class="chart-stat-val tabular">${val} ops</div>
      </div>
    `;
  }).join('');

  return `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Time complexity growth chart">
      ${gridLines}
      <line x1="${toX(sampleN).toFixed(1)}" y1="${padT}" x2="${toX(sampleN).toFixed(1)}" y2="${padT + plotH}" stroke="#4a463f" stroke-dasharray="4 4" stroke-width="1.5" />
      ${paths}
      <text x="${padL}" y="${height - 10}" fill="#7b766c" font-family="'IBM Plex Mono', monospace" font-size="10">n = 1</text>
      <text x="${toX(sampleN).toFixed(1)}" y="${height - 10}" text-anchor="middle" fill="#f3f1ea" font-family="'IBM Plex Mono', monospace" font-size="10" font-weight="600">n = ${sampleN}</text>
      <text x="${width - padR}" y="${height - 10}" text-anchor="end" fill="#7b766c" font-family="'IBM Plex Mono', monospace" font-size="10">n = ${maxN}</text>
    </svg>
    <div class="chart-readout">${readout}</div>
  `;
}
