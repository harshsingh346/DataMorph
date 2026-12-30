// Pure JS Graph presets, edge parser, and step-by-step trace generators
// Covers DFS, BFS, Dijkstra's algorithm, Prim's algorithm, and Floyd-Warshall

const INF = Number.POSITIVE_INFINITY;

export const GRAPH_PRESETS = {
  balanced: {
    id: 'balanced',
    label: 'Balanced 6-Node',
    edgeText: 'A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3',
    nodes: ['A', 'B', 'C', 'D', 'E', 'F'],
    positions: {
      A: { x: 75, y: 150 },
      B: { x: 215, y: 58 },
      C: { x: 215, y: 242 },
      D: { x: 385, y: 58 },
      E: { x: 385, y: 242 },
      F: { x: 525, y: 150 },
    },
  },
  diamond: {
    id: 'diamond',
    label: 'Diamond Relay (5)',
    edgeText: 'A-B:3, A-C:1, B-C:1, B-D:4, C-D:7, D-E:2, C-E:8',
    nodes: ['A', 'B', 'C', 'D', 'E'],
    positions: {
      A: { x: 80, y: 150 },
      B: { x: 235, y: 60 },
      C: { x: 235, y: 240 },
      D: { x: 405, y: 60 },
      E: { x: 515, y: 190 },
    },
  },
  compact: {
    id: 'compact',
    label: 'Compact 4-Node',
    edgeText: 'A-B:3, A-C:8, B-C:2, B-D:5, C-D:1',
    nodes: ['A', 'B', 'C', 'D'],
    positions: {
      A: { x: 145, y: 74 },
      B: { x: 455, y: 74 },
      C: { x: 145, y: 226 },
      D: { x: 455, y: 226 },
    },
  },
};

function edgeKey(u, v) {
  return u < v ? `${u}-${v}` : `${v}-${u}`;
}

export function computeCircularPositions(nodes) {
  const cx = 300;
  const cy = 150;
  const rx = nodes.length <= 4 ? 175 : 215;
  const ry = nodes.length <= 4 ? 86 : 102;
  const pos = {};
  nodes.forEach((id, i) => {
    const angle = Math.PI + (2 * Math.PI * i) / Math.max(1, nodes.length);
    pos[id] = {
      x: Math.round(cx + rx * Math.cos(angle)),
      y: Math.round(cy + ry * Math.sin(angle)),
    };
  });
  return pos;
}

export function parseGraphEdges(raw, presetPositions = null) {
  const text = String(raw ?? '').trim();
  if (!text) {
    return { ok: false, error: 'Enter at least one edge (e.g. A-B:4, B-C:2).' };
  }
  const tokens = text
    .split(/[,;\n]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    return { ok: false, error: 'Enter at least one edge (e.g. A-B:4, B-C:2).' };
  }
  if (tokens.length > 15) {
    return { ok: false, error: 'Keep custom graphs to at most 15 edges for readable labels.' };
  }

  const edgeMap = new Map();
  const nodeSet = new Set();

  for (const tok of tokens) {
    const m = tok.match(/^([A-Za-z])\s*-\s*([A-Za-z])(?:\s*:\s*(\d+))?$/);
    if (!m) {
      return { ok: false, error: `Invalid edge "${tok}". Use format A-B:4 or A-B.` };
    }
    const u = m[1].toUpperCase();
    const v = m[2].toUpperCase();
    if (u === v) {
      return { ok: false, error: `Self-loop "${u}-${v}" is not supported.` };
    }
    const weight = m[3] !== undefined ? Number(m[3]) : 1;
    if (!Number.isInteger(weight) || weight < 1 || weight > 99) {
      return { ok: false, error: `Edge weight for ${u}-${v} must be an integer between 1 and 99.` };
    }
    nodeSet.add(u);
    nodeSet.add(v);
    if (nodeSet.size > 6) {
      return { ok: false, error: 'Use at most 6 distinct node letters (e.g. A–F) for clean visualization.' };
    }
    edgeMap.set(edgeKey(u, v), { u: u < v ? u : v, v: u < v ? v : u, weight });
  }

  const nodes = Array.from(nodeSet).sort();
  const edges = Array.from(edgeMap.values());

  const matchesPreset = presetPositions && nodes.every((n) => Boolean(presetPositions[n]));
  const positions = matchesPreset ? presetPositions : computeCircularPositions(nodes);

  return {
    ok: true,
    graph: { nodes, edges, positions },
  };
}

export function buildPresetGraph(presetId) {
  const preset = GRAPH_PRESETS[presetId] || GRAPH_PRESETS.balanced;
  const parsed = parseGraphEdges(preset.edgeText, preset.positions);
  return parsed.ok ? parsed.graph : { nodes: [], edges: [], positions: {} };
}

function buildAdjacency(graph) {
  const adj = {};
  for (const n of graph.nodes) adj[n] = [];
  for (const e of graph.edges) {
    adj[e.u].push({ node: e.v, weight: e.weight });
    adj[e.v].push({ node: e.u, weight: e.weight });
  }
  for (const n of graph.nodes) {
    adj[n].sort((a, b) => a.node.localeCompare(b.node));
  }
  return adj;
}

function resolveStart(graph, startNode) {
  if (graph.nodes.includes(startNode)) return startNode;
  return graph.nodes[0] || 'A';
}

function cloneGraphSnap(graph, extra) {
  return {
    kind: 'graph',
    nodes: graph.nodes,
    edges: graph.edges,
    positions: graph.positions,
    ...extra,
  };
}

// ---------- DFS (Explicit LIFO Stack Method) ----------
export function dfsTrace(graph, requestedStart = 'A') {
  const start = resolveStart(graph, requestedStart);
  const adj = buildAdjacency(graph);
  const visited = new Set();
  const stack = [start];
  const order = [];
  const treeEdges = [];
  const parentMap = {};
  const steps = [];

  steps.push({
    id: 0,
    tag: 'START',
    title: `Push start node ${start}`,
    explanation: `Initialize DFS from ${start} using an explicit LIFO stack. Push ${start} onto the top so exploration goes deep before backtracking.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'dfs',
      structureKind: 'stack',
      startNode: start,
      activeNode: null,
      visitedNodes: [],
      frontierNodes: [...stack],
      activeEdge: null,
      treeEdges: [],
      rejectedEdge: null,
      structureLabel: 'LIFO Stack',
      structureItems: [...stack],
      methodOp: 'PUSH',
      methodDetail: `stack.push(${start})`,
      affectedNodes: [start],
      order: [],
    }),
    lines: { python: 3, javascript: 3, c: 4, cpp: 5 },
    comparisons: 0,
    variables: [
      { name: 'start', value: start },
      { name: 'stack', value: `[${stack.join(', ')}]` },
      { name: 'top', value: start },
      { name: 'order', value: '[]' },
    ],
  });

  let ops = 0;
  while (stack.length > 0) {
    const u = stack.pop();
    ops++;
    if (visited.has(u)) {
      steps.push({
        id: steps.length,
        tag: 'COMPARE',
        title: `Pop & skip visited ${u}`,
        explanation: `Pop ${u} from the top of the stack. Since ${u} is already visited, discard this duplicate entry and continue.`,
        snapshot: cloneGraphSnap(graph, {
          algoMode: 'dfs',
          structureKind: 'stack',
          startNode: start,
          activeNode: u,
          visitedNodes: Array.from(visited),
          frontierNodes: [...new Set(stack)],
          activeEdge: null,
          treeEdges: [...treeEdges],
          rejectedEdge: null,
          structureLabel: 'LIFO Stack',
          structureItems: [...stack],
          methodOp: 'SKIP',
          methodDetail: `pop() → ${u} (visited)`,
          affectedNodes: [u],
          order: [...order],
        }),
        lines: { python: 8, javascript: 7, c: 7, cpp: 8 },
        comparisons: ops,
        variables: [
          { name: 'u', value: u },
          { name: 'stack', value: `[${stack.join(', ')}]` },
          { name: 'top', value: stack.length ? stack[stack.length - 1] : 'empty' },
        ],
      });
      continue;
    }

    visited.add(u);
    order.push(u);
    const parent = parentMap[u];
    const edge = parent ? edgeKey(parent, u) : null;
    if (edge) treeEdges.push(edge);

    steps.push({
      id: steps.length,
      tag: 'VISIT',
      title: `Pop & visit ${u}`,
      explanation: `Pop ${u} from the top of the LIFO stack, mark it visited, and append it to the DFS order.`,
      snapshot: cloneGraphSnap(graph, {
        algoMode: 'dfs',
        structureKind: 'stack',
        startNode: start,
        activeNode: u,
        visitedNodes: Array.from(visited),
        frontierNodes: [...new Set(stack)],
        activeEdge: edge,
        treeEdges: [...treeEdges],
        rejectedEdge: null,
        structureLabel: 'LIFO Stack',
        structureItems: [...stack],
        methodOp: 'POP',
        methodDetail: `stack.pop() → ${u}`,
        affectedNodes: [u],
        order: [...order],
      }),
      lines: { python: 9, javascript: 8, c: 8, cpp: 9 },
      comparisons: ops,
      variables: [
        { name: 'u', value: u },
        { name: 'visited', value: `{${order.join(', ')}}` },
        { name: 'stack', value: `[${stack.join(', ')}]` },
        { name: 'top', value: stack.length ? stack[stack.length - 1] : 'empty' },
      ],
    });

    const neighbors = [...adj[u]].reverse();
    const pushed = [];
    for (const nb of neighbors) {
      if (!visited.has(nb.node)) {
        stack.push(nb.node);
        if (parentMap[nb.node] === undefined && nb.node !== start) {
          parentMap[nb.node] = u;
        }
        pushed.push(nb.node);
      }
    }

    if (pushed.length > 0) {
      const nextTop = stack[stack.length - 1];
      steps.push({
        id: steps.length,
        tag: 'INSERT',
        title: `Push neighbors of ${u}`,
        explanation: `Push unvisited neighbor${pushed.length > 1 ? 's' : ''} [${pushed.join(', ')}] onto the stack in reverse order so ${nextTop} sits on top and is popped next.`,
        snapshot: cloneGraphSnap(graph, {
          algoMode: 'dfs',
          structureKind: 'stack',
          startNode: start,
          activeNode: u,
          visitedNodes: Array.from(visited),
          frontierNodes: [...new Set(stack)],
          activeEdge: edgeKey(u, nextTop),
          treeEdges: [...treeEdges],
          rejectedEdge: null,
          structureLabel: 'LIFO Stack',
          structureItems: [...stack],
          methodOp: 'PUSH',
          methodDetail: `push(${pushed.join(', ')})`,
          affectedNodes: [...pushed],
          order: [...order],
        }),
        lines: { python: 13, javascript: 12, c: 12, cpp: 13 },
        comparisons: ops,
        variables: [
          { name: 'u', value: u },
          { name: 'pushed', value: `[${pushed.join(', ')}]` },
          { name: 'stack', value: `[${stack.join(', ')}]` },
          { name: 'top', value: nextTop },
        ],
      });
    }
  }

  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'DFS traversal complete',
    explanation: `Stack is empty. Visited ${order.length} reachable node${order.length === 1 ? '' : 's'}: ${order.join(' → ')}.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'dfs',
      structureKind: 'stack',
      startNode: start,
      activeNode: null,
      visitedNodes: Array.from(visited),
      frontierNodes: [],
      activeEdge: null,
      treeEdges: [...treeEdges],
      rejectedEdge: null,
      structureLabel: 'LIFO Stack',
      structureItems: [],
      methodOp: 'DONE',
      methodDetail: 'stack empty',
      affectedNodes: [],
      order: [...order],
    }),
    lines: { python: 14, javascript: 16, c: 15, cpp: 16 },
    comparisons: ops,
    variables: [{ name: 'order', value: `[${order.join(', ')}]` }],
  });

  return {
    operationKey: 'graph-dfs',
    label: `DFS · Stack (from ${start})`,
    summary: `Order: ${order.join(' → ')}`,
    output: order.join(' → '),
    steps,
  };
}

// ---------- BFS (Explicit FIFO Queue Method) ----------
export function bfsTrace(graph, requestedStart = 'A') {
  const start = resolveStart(graph, requestedStart);
  const adj = buildAdjacency(graph);
  const visited = new Set([start]);
  const queue = [start];
  const levelMap = { [start]: 0 };
  const order = [];
  const treeEdges = [];
  const steps = [];

  steps.push({
    id: 0,
    tag: 'START',
    title: `Enqueue start node ${start}`,
    explanation: `Initialize BFS from ${start} using an explicit FIFO queue. Mark ${start} visited at level 0 and enqueue it at the rear.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'bfs',
      structureKind: 'queue',
      startNode: start,
      activeNode: null,
      visitedNodes: [start],
      frontierNodes: [...queue],
      activeEdge: null,
      treeEdges: [],
      rejectedEdge: null,
      structureLabel: 'FIFO Queue',
      structureItems: [...queue],
      methodOp: 'ENQUEUE',
      methodDetail: `queue.enqueue(${start})`,
      affectedNodes: [start],
      levelMap: { ...levelMap },
      order: [],
    }),
    lines: { python: 3, javascript: 3, c: 5, cpp: 6 },
    comparisons: 0,
    variables: [
      { name: 'start', value: start },
      { name: 'queue', value: `[${queue.join(', ')}]` },
      { name: 'front', value: start },
      { name: 'level', value: '0' },
    ],
  });

  let ops = 0;
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    ops++;

    steps.push({
      id: steps.length,
      tag: 'VISIT',
      title: `Dequeue & visit ${u}`,
      explanation: `Dequeue ${u} (level ${levelMap[u]}) from the front of the FIFO queue and inspect its neighbors.`,
      snapshot: cloneGraphSnap(graph, {
        algoMode: 'bfs',
        structureKind: 'queue',
        startNode: start,
        activeNode: u,
        visitedNodes: [...order],
        frontierNodes: [...queue],
        activeEdge: null,
        treeEdges: [...treeEdges],
        rejectedEdge: null,
        structureLabel: 'FIFO Queue',
        structureItems: [...queue],
        methodOp: 'DEQUEUE',
        methodDetail: `queue.dequeue() → ${u}`,
        affectedNodes: [u],
        levelMap: { ...levelMap },
        order: [...order],
      }),
      lines: { python: 7, javascript: 7, c: 8, cpp: 9 },
      comparisons: ops,
      variables: [
        { name: 'u', value: u },
        { name: 'level', value: String(levelMap[u]) },
        { name: 'order', value: `[${order.join(', ')}]` },
        { name: 'queue', value: `[${queue.join(', ')}]` },
        { name: 'front', value: queue.length ? queue[0] : 'empty' },
      ],
    });

    for (const nb of adj[u]) {
      ops++;
      if (!visited.has(nb.node)) {
        visited.add(nb.node);
        levelMap[nb.node] = levelMap[u] + 1;
        queue.push(nb.node);
        const ek = edgeKey(u, nb.node);
        treeEdges.push(ek);
        steps.push({
          id: steps.length,
          tag: 'INSERT',
          title: `Enqueue ${nb.node} (level ${levelMap[nb.node]})`,
          explanation: `${nb.node} is unvisited from ${u}. Mark it visited and enqueue it at the rear of the queue (hop distance ${levelMap[nb.node]}).`,
          snapshot: cloneGraphSnap(graph, {
            algoMode: 'bfs',
            structureKind: 'queue',
            startNode: start,
            activeNode: u,
            visitedNodes: [...order],
            frontierNodes: [...queue],
            activeEdge: ek,
            treeEdges: [...treeEdges],
            rejectedEdge: null,
            structureLabel: 'FIFO Queue',
            structureItems: [...queue],
            methodOp: 'ENQUEUE',
            methodDetail: `enqueue(${nb.node}) → rear`,
            affectedNodes: [nb.node],
            levelMap: { ...levelMap },
            order: [...order],
          }),
          lines: { python: 11, javascript: 11, c: 12, cpp: 13 },
          comparisons: ops,
          variables: [
            { name: 'u', value: u },
            { name: 'v', value: nb.node },
            { name: 'level', value: String(levelMap[nb.node]) },
            { name: 'queue', value: `[${queue.join(', ')}]` },
            { name: 'front', value: queue[0] },
          ],
        });
      }
    }
  }

  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'BFS traversal complete',
    explanation: `Queue is empty. Explored ${order.length} reachable node${order.length === 1 ? '' : 's'} by shortest hop distance: ${order.join(' → ')}.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'bfs',
      structureKind: 'queue',
      startNode: start,
      activeNode: null,
      visitedNodes: [...order],
      frontierNodes: [],
      activeEdge: null,
      treeEdges: [...treeEdges],
      rejectedEdge: null,
      structureLabel: 'FIFO Queue',
      structureItems: [],
      methodOp: 'DONE',
      methodDetail: 'queue empty',
      affectedNodes: [],
      levelMap: { ...levelMap },
      order: [...order],
    }),
    lines: { python: 12, javascript: 15, c: 16, cpp: 17 },
    comparisons: ops,
    variables: [{ name: 'order', value: `[${order.join(', ')}]` }],
  });

  return {
    operationKey: 'graph-bfs',
    label: `BFS · Queue (from ${start})`,
    summary: `Order: ${order.join(' → ')}`,
    output: order.join(' → '),
    steps,
  };
}

// ---------- DIJKSTRA ----------
function serializeDistTable(nodes, dist, prev) {
  return nodes.map((n) => ({
    node: n,
    dist: dist[n] === INF ? '∞' : String(dist[n]),
    prev: prev[n] || '—',
  }));
}

export function dijkstraTrace(graph, requestedStart = 'A') {
  const start = resolveStart(graph, requestedStart);
  const adj = buildAdjacency(graph);
  const dist = {};
  const prev = {};
  const settled = new Set();
  const steps = [];

  for (const n of graph.nodes) {
    dist[n] = INF;
    prev[n] = null;
  }
  dist[start] = 0;

  const getTreeEdges = () => {
    const out = [];
    for (const n of settled) {
      if (prev[n]) out.push(edgeKey(prev[n], n));
    }
    return out;
  };

  steps.push({
    id: 0,
    tag: 'START',
    title: `Initialize dist[${start}] = 0`,
    explanation: `Set source ${start} distance to 0 and all other vertices to ∞.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'dijkstra',
      startNode: start,
      activeNode: start,
      visitedNodes: [],
      frontierNodes: [start],
      activeEdge: null,
      treeEdges: [],
      rejectedEdge: null,
      distTable: serializeDistTable(graph.nodes, dist, prev),
    }),
    lines: { python: 3, javascript: 4, c: 4, cpp: 4 },
    comparisons: 0,
    variables: [
      { name: 'source', value: start },
      { name: `dist[${start}]`, value: '0' },
    ],
  });

  let comparisons = 0;
  while (settled.size < graph.nodes.length) {
    let u = null;
    let bestD = INF;
    for (const n of graph.nodes) {
      if (!settled.has(n) && dist[n] < bestD) {
        bestD = dist[n];
        u = n;
      }
    }
    if (u === null) break;

    settled.add(u);
    comparisons++;
    const frontier = graph.nodes.filter((n) => !settled.has(n) && dist[n] < INF);

    steps.push({
      id: steps.length,
      tag: 'VISIT',
      title: `Settle ${u} (dist = ${dist[u]})`,
      explanation: `${u} has the smallest tentative distance (${dist[u]}), so its shortest path is now locked in.`,
      snapshot: cloneGraphSnap(graph, {
        algoMode: 'dijkstra',
        startNode: start,
        activeNode: u,
        visitedNodes: Array.from(settled),
        frontierNodes: frontier,
        activeEdge: prev[u] ? edgeKey(prev[u], u) : null,
        treeEdges: getTreeEdges(),
        rejectedEdge: null,
        distTable: serializeDistTable(graph.nodes, dist, prev),
      }),
      lines: { python: 6, javascript: 8, c: 8, cpp: 7 },
      comparisons,
      variables: [
        { name: 'u', value: u },
        { name: `dist[${u}]`, value: String(dist[u]) },
        { name: 'settled', value: String(settled.size) },
      ],
    });

    for (const nb of adj[u]) {
      if (settled.has(nb.node)) continue;
      comparisons++;
      const cand = dist[u] + nb.weight;
      const improved = cand < dist[nb.node];
      const oldStr = dist[nb.node] === INF ? '∞' : String(dist[nb.node]);
      if (improved) {
        dist[nb.node] = cand;
        prev[nb.node] = u;
      }
      steps.push({
        id: steps.length,
        tag: improved ? 'SWAP' : 'COMPARE',
        title: improved
          ? `Relax ${u} → ${nb.node}: ${oldStr} → ${cand}`
          : `Check ${u} → ${nb.node} (${cand} ≥ ${oldStr})`,
        explanation: improved
          ? `Path via ${u} costs ${dist[u]} + ${nb.weight} = ${cand}, beating ${oldStr}. Update dist[${nb.node}].`
          : `Path via ${u} costs ${cand}, which does not improve ${oldStr}. Keep current distance.`,
        snapshot: cloneGraphSnap(graph, {
          algoMode: 'dijkstra',
          startNode: start,
          activeNode: u,
          visitedNodes: Array.from(settled),
          frontierNodes: graph.nodes.filter((n) => !settled.has(n) && dist[n] < INF),
          activeEdge: improved ? edgeKey(u, nb.node) : null,
          treeEdges: getTreeEdges(),
          rejectedEdge: improved ? null : edgeKey(u, nb.node),
          distTable: serializeDistTable(graph.nodes, dist, prev),
        }),
        lines: improved
          ? { python: 11, javascript: 11, c: 11, cpp: 11 }
          : { python: 10, javascript: 10, c: 10, cpp: 10 },
        comparisons,
        variables: [
          { name: 'edge', value: `${u}-${nb.node} (${nb.weight})` },
          { name: 'candidate', value: String(cand) },
          { name: `dist[${nb.node}]`, value: dist[nb.node] === INF ? '∞' : String(dist[nb.node]) },
        ],
      });
    }
  }

  const summaryParts = graph.nodes.map((n) => `${n}:${dist[n] === INF ? '∞' : dist[n]}`);
  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'Shortest paths computed',
    explanation: `Final distances from ${start}: ${summaryParts.join(', ')}.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'dijkstra',
      startNode: start,
      activeNode: null,
      visitedNodes: Array.from(settled),
      frontierNodes: [],
      activeEdge: null,
      treeEdges: getTreeEdges(),
      rejectedEdge: null,
      distTable: serializeDistTable(graph.nodes, dist, prev),
    }),
    lines: { python: 13, javascript: 15, c: 14, cpp: 15 },
    comparisons,
    variables: [{ name: 'distances', value: summaryParts.join(', ') }],
  });

  return {
    operationKey: 'graph-dijkstra',
    label: `Dijkstra (from ${start})`,
    summary: summaryParts.join(', '),
    output: summaryParts.join(', '),
    steps,
  };
}

// ---------- PRIM'S MST ----------
export function primTrace(graph, requestedStart = 'A') {
  const start = resolveStart(graph, requestedStart);
  const adj = buildAdjacency(graph);
  const inMST = new Set([start]);
  const mstEdges = [];
  const mstKeys = [];
  let totalWeight = 0;
  let comparisons = 0;
  const steps = [];

  steps.push({
    id: 0,
    tag: 'START',
    title: `Seed MST with node ${start}`,
    explanation: `Start Prim's algorithm at ${start}. On each step, pick the lightest edge crossing from the MST to an outside node.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'prim',
      startNode: start,
      activeNode: start,
      visitedNodes: [start],
      frontierNodes: adj[start].map((x) => x.node),
      activeEdge: null,
      treeEdges: [],
      rejectedEdge: null,
      mstEdges: [],
      totalWeight: 0,
    }),
    lines: { python: 2, javascript: 2, c: 4, cpp: 4 },
    comparisons: 0,
    variables: [
      { name: 'start', value: start },
      { name: 'totalWeight', value: '0' },
    ],
  });

  while (inMST.size < graph.nodes.length) {
    let best = null;
    const candidates = [];
    for (const u of inMST) {
      for (const nb of adj[u]) {
        if (!inMST.has(nb.node)) {
          comparisons++;
          candidates.push({ u, v: nb.node, weight: nb.weight });
          if (!best || nb.weight < best.weight || (nb.weight === best.weight && `${u}-${nb.node}` < `${best.u}-${best.v}`)) {
            best = { u, v: nb.node, weight: nb.weight };
          }
        }
      }
    }

    if (!best) break;
    const frontierNodes = Array.from(new Set(candidates.map((c) => c.v)));

    steps.push({
      id: steps.length,
      tag: 'COMPARE',
      title: `Best crossing edge: ${best.u}–${best.v} (${best.weight})`,
      explanation: `Evaluated ${candidates.length} cut edge${candidates.length === 1 ? '' : 's'}. Minimum weight edge is ${best.u}–${best.v} with cost ${best.weight}.`,
      snapshot: cloneGraphSnap(graph, {
        algoMode: 'prim',
        startNode: start,
        activeNode: best.v,
        visitedNodes: Array.from(inMST),
        frontierNodes,
        activeEdge: edgeKey(best.u, best.v),
        treeEdges: [...mstKeys],
        rejectedEdge: null,
        mstEdges: [...mstEdges],
        totalWeight,
      }),
      lines: { python: 7, javascript: 8, c: 10, cpp: 8 },
      comparisons,
      variables: [
        { name: 'candidate', value: `${best.u}-${best.v}` },
        { name: 'weight', value: String(best.weight) },
        { name: 'cutEdges', value: String(candidates.length) },
      ],
    });

    inMST.add(best.v);
    mstEdges.push(best);
    mstKeys.push(edgeKey(best.u, best.v));
    totalWeight += best.weight;

    steps.push({
      id: steps.length,
      tag: 'INSERT',
      title: `Add ${best.u}–${best.v} to MST`,
      explanation: `Node ${best.v} joins the spanning tree. Running MST weight is ${totalWeight}.`,
      snapshot: cloneGraphSnap(graph, {
        algoMode: 'prim',
        startNode: start,
        activeNode: best.v,
        visitedNodes: Array.from(inMST),
        frontierNodes: frontierNodes.filter((n) => !inMST.has(n)),
        activeEdge: edgeKey(best.u, best.v),
        treeEdges: [...mstKeys],
        rejectedEdge: null,
        mstEdges: [...mstEdges],
        totalWeight,
      }),
      lines: { python: 11, javascript: 14, c: 15, cpp: 11 },
      comparisons,
      variables: [
        { name: 'added', value: `${best.u}-${best.v} (${best.weight})` },
        { name: 'totalWeight', value: String(totalWeight) },
        { name: 'edges', value: `${mstEdges.length} / ${graph.nodes.length - 1}` },
      ],
    });
  }

  const edgeLabels = mstEdges.map((e) => `${e.u}-${e.v}(${e.weight})`);
  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: `MST complete · Total weight ${totalWeight}`,
    explanation: `Spanning tree contains ${mstEdges.length} edge${mstEdges.length === 1 ? '' : 's'}: ${edgeLabels.join(', ')}.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'prim',
      startNode: start,
      activeNode: null,
      visitedNodes: Array.from(inMST),
      frontierNodes: [],
      activeEdge: null,
      treeEdges: [...mstKeys],
      rejectedEdge: null,
      mstEdges: [...mstEdges],
      totalWeight,
    }),
    lines: { python: 15, javascript: 17, c: 17, cpp: 16 },
    comparisons,
    variables: [
      { name: 'totalWeight', value: String(totalWeight) },
      { name: 'edges', value: String(mstEdges.length) },
    ],
  });

  return {
    operationKey: 'graph-prim',
    label: `Prim MST (from ${start})`,
    summary: `Total weight: ${totalWeight} (${mstEdges.length} edges)`,
    output: `Weight ${totalWeight}`,
    steps,
  };
}

// ---------- FLOYD-WARSHALL ----------
function cloneMatrix(m) {
  return m.map((row) => row.map((v) => (v === INF ? '∞' : v)));
}

export function floydWarshallTrace(graph) {
  const nodes = graph.nodes;
  const n = nodes.length;
  const idxMap = Object.fromEntries(nodes.map((id, i) => [id, i]));
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF)),
  );
  for (const e of graph.edges) {
    const u = idxMap[e.u];
    const v = idxMap[e.v];
    dist[u][v] = Math.min(dist[u][v], e.weight);
    dist[v][u] = Math.min(dist[v][u], e.weight);
  }

  const steps = [
    {
      id: 0,
      tag: 'START',
      title: 'Initialize distance matrix D⁰',
      explanation: 'Set diagonal entries D[i][i] = 0, direct edges to their weights, and non-edges to ∞.',
      snapshot: cloneGraphSnap(graph, {
        algoMode: 'floyd-warshall',
        startNode: null,
        activeNode: null,
        visitedNodes: [],
        frontierNodes: [],
        activeEdge: null,
        treeEdges: [],
        rejectedEdge: null,
        matrix: cloneMatrix(dist),
        pivotK: null,
        checkI: null,
        checkJ: null,
        updatedCell: null,
      }),
      lines: { python: 2, javascript: 2, c: 2, cpp: 2 },
      comparisons: 0,
      swaps: 0,
      variables: [
        { name: 'V', value: String(n) },
        { name: 'updates', value: '0' },
      ],
    },
  ];

  let comparisons = 0;
  let updates = 0;

  for (let k = 0; k < n; k++) {
    const kLabel = nodes[k];
    steps.push({
      id: steps.length,
      tag: 'POINTER',
      title: `Pivot node k = ${kLabel}`,
      explanation: `Allow routes to pass through intermediate node ${kLabel} and check all pairs (i, j).`,
      snapshot: cloneGraphSnap(graph, {
        algoMode: 'floyd-warshall',
        startNode: null,
        activeNode: kLabel,
        visitedNodes: nodes.slice(0, k),
        frontierNodes: [],
        activeEdge: null,
        treeEdges: [],
        rejectedEdge: null,
        matrix: cloneMatrix(dist),
        pivotK: k,
        checkI: null,
        checkJ: null,
        updatedCell: null,
      }),
      lines: { python: 3, javascript: 3, c: 2, cpp: 3 },
      comparisons,
      swaps: updates,
      variables: [
        { name: 'k', value: kLabel },
        { name: 'updates', value: String(updates) },
      ],
    });

    for (let i = 0; i < n; i++) {
      if (i === k || dist[i][k] === INF) continue;
      for (let j = 0; j < n; j++) {
        if (j === k || j === i || dist[k][j] === INF) continue;
        // Record only meaningful updates and selected representative checks if graph has 6 nodes
        const through = dist[i][k] + dist[k][j];
        const cur = dist[i][j];
        const curStr = cur === INF ? '∞' : String(cur);
        comparisons++;

        if (through < cur) {
          dist[i][j] = through;
          updates++;
          steps.push({
            id: steps.length,
            tag: 'SWAP',
            title: `Update D[${nodes[i]}][${nodes[j]}]: ${curStr} → ${through}`,
            explanation: `Via pivot ${kLabel}: D[${nodes[i]}][${kLabel}] (${dist[i][k]}) + D[${kLabel}][${nodes[j]}] (${dist[k][j]}) = ${through} < ${curStr}.`,
            snapshot: cloneGraphSnap(graph, {
              algoMode: 'floyd-warshall',
              startNode: null,
              activeNode: kLabel,
              visitedNodes: nodes.slice(0, k),
              frontierNodes: [nodes[i], nodes[j]],
              activeEdge: edgeKey(nodes[i], kLabel),
              treeEdges: [],
              rejectedEdge: null,
              matrix: cloneMatrix(dist),
              pivotK: k,
              checkI: i,
              checkJ: j,
              updatedCell: [i, j],
            }),
            lines: { python: 7, javascript: 7, c: 6, cpp: 7 },
            comparisons,
            swaps: updates,
            variables: [
              { name: 'k, i, j', value: `${kLabel}, ${nodes[i]}, ${nodes[j]}` },
              { name: 'via k', value: `${dist[i][k]} + ${dist[k][j]} = ${through}` },
              { name: 'updated', value: `${curStr} → ${through}` },
            ],
          });
        } else if (n <= 4 || i < j) {
          steps.push({
            id: steps.length,
            tag: 'COMPARE',
            title: `Keep D[${nodes[i]}][${nodes[j]}] = ${curStr}`,
            explanation: `Via ${kLabel}: ${dist[i][k]} + ${dist[k][j]} = ${through} is not shorter than ${curStr}.`,
            snapshot: cloneGraphSnap(graph, {
              algoMode: 'floyd-warshall',
              startNode: null,
              activeNode: kLabel,
              visitedNodes: nodes.slice(0, k),
              frontierNodes: [nodes[i], nodes[j]],
              activeEdge: null,
              treeEdges: [],
              rejectedEdge: null,
              matrix: cloneMatrix(dist),
              pivotK: k,
              checkI: i,
              checkJ: j,
              updatedCell: null,
            }),
            lines: { python: 6, javascript: 6, c: 5, cpp: 6 },
            comparisons,
            swaps: updates,
            variables: [
              { name: 'k, i, j', value: `${kLabel}, ${nodes[i]}, ${nodes[j]}` },
              { name: 'via k', value: String(through) },
              { name: 'current', value: curStr },
            ],
          });
        }
      }
    }
  }

  steps.push({
    id: steps.length,
    tag: 'DONE',
    title: 'All-pairs shortest paths ready',
    explanation: `Completed all ${n} pivot passes with ${updates} matrix relaxation${updates === 1 ? '' : 's'}.`,
    snapshot: cloneGraphSnap(graph, {
      algoMode: 'floyd-warshall',
      startNode: null,
      activeNode: null,
      visitedNodes: [...nodes],
      frontierNodes: [],
      activeEdge: null,
      treeEdges: [],
      rejectedEdge: null,
      matrix: cloneMatrix(dist),
      pivotK: null,
      checkI: null,
      checkJ: null,
      updatedCell: null,
    }),
    lines: { python: 8, javascript: 11, c: 10, cpp: 11 },
    comparisons,
    swaps: updates,
    variables: [
      { name: 'passes', value: String(n) },
      { name: 'updates', value: String(updates) },
    ],
  });

  const samplePair = n >= 2 ? `D[${nodes[0]}][${nodes[n - 1]}] = ${dist[0][n - 1] === INF ? '∞' : dist[0][n - 1]}` : '';
  return {
    operationKey: 'graph-floyd-warshall',
    label: 'Floyd–Warshall',
    summary: `${updates} relaxations across ${n} pivots · ${samplePair}`,
    output: dist[0] && n >= 2 ? `${nodes[0]}→${nodes[n - 1]}: ${dist[0][n - 1] === INF ? '∞' : dist[0][n - 1]}` : 'Done',
    steps,
  };
}
