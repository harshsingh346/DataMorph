import { ArrowRight } from 'lucide-react';
import { MAX_LINEAR_SIZE } from '../core/structures';
import type {
  BSTNodeData,
  BSTSnapshot,
  LinkedListSnapshot,
  QueueSnapshot,
  StackSnapshot,
} from '../core/types';

// ---------- STACK VISUALIZER ----------

export function StackVisualizer({ snapshot }: { snapshot: StackSnapshot }) {
  const slots = Array.from({ length: MAX_LINEAR_SIZE }, (_, idx) => idx);
  const topIndex = snapshot.items.length - 1;

  return (
    <div
      data-testid="stack-stage"
      className="w-full min-h-[300px] flex flex-col items-center justify-end py-5 px-4"
    >
      <div className="flex items-end gap-6 w-full max-w-sm justify-center">
        {/* Pointer column */}
        <div className="flex flex-col-reverse gap-2 pb-1 w-16 text-right shrink-0">
          {slots.map((idx) => (
            <div key={idx} className="h-9 flex items-center justify-end font-mono text-[11px] tabular-nums">
              {idx === topIndex ? (
                <span className="inline-flex items-center gap-1 font-semibold text-sky-400">
                  TOP <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              ) : (
                <span className="text-slate-500">[{idx}]</span>
              )}
            </div>
          ))}
        </div>

        {/* Stack chamber */}
        <div className="flex flex-col-reverse gap-2 border-x-2 border-b-2 border-slate-700 rounded-b-xl px-2.5 pb-2.5 pt-3 w-48 bg-slate-950/60">
          {slots.map((idx) => {
            const hasVal = idx < snapshot.items.length;
            const val = hasVal ? snapshot.items[idx] : null;
            const isAction = snapshot.actionIndex === idx;
            const isHighlight = snapshot.highlightIndex === idx;

            if (!hasVal) {
              return (
                <div
                  key={idx}
                  className="h-9 rounded-lg border border-dashed border-slate-700/80 flex items-center justify-center text-[11px] text-slate-500"
                >
                  empty
                </div>
              );
            }

            return (
              <div
                key={`${idx}-${val}`}
                className={`h-9 rounded-lg border flex items-center justify-between px-3 font-mono text-sm font-semibold tabular-nums transition-all duration-200 ${
                  isAction
                    ? 'bg-emerald-600 border-emerald-500 text-white scale-[1.03]'
                    : isHighlight
                      ? 'bg-sky-600 border-sky-500 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-100'
                }`}
              >
                <span>{val}</span>
                <span
                  className={`text-[10px] font-sans font-medium ${
                    isAction || isHighlight ? 'text-white/90' : 'text-slate-400'
                  }`}
                >
                  {isAction ? 'ACTIVE' : idx === topIndex ? 'TOP' : ''}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs text-slate-400 font-mono tabular-nums">
        <span>LIFO (Last In, First Out)</span>
        <span aria-hidden="true">·</span>
        <span>Size {snapshot.items.length} / {MAX_LINEAR_SIZE}</span>
      </div>
    </div>
  );
}

// ---------- QUEUE VISUALIZER ----------

export function QueueVisualizer({ snapshot }: { snapshot: QueueSnapshot }) {
  const n = snapshot.items.length;

  return (
    <div
      data-testid="queue-stage"
      className="w-full min-h-[300px] flex flex-col items-center justify-center py-6 px-4"
    >
      {n === 0 ? (
        <div className="border border-dashed border-slate-700 rounded-xl px-8 py-12 text-center text-sm text-slate-400">
          Queue is empty. Enqueue a value to begin.
        </div>
      ) : (
        <div className="w-full overflow-x-auto pb-2 flex justify-start sm:justify-center">
          <div className="flex items-center justify-center gap-2 min-w-max px-4">
            <div className="text-xs font-medium text-sky-400 pr-2 text-right leading-tight">
              <div>Dequeue</div>
              <div className="font-mono text-[10px] text-slate-400">FRONT</div>
            </div>

            <div className="flex items-center gap-2 border-y-2 border-slate-700 py-4 px-3 bg-slate-950/60">
              {snapshot.items.map((val, idx) => {
                const isFront = idx === 0;
                const isRear = idx === n - 1;
                const isAction = snapshot.actionIndex === idx;
                const isHighlight = snapshot.highlightIndex === idx;

                return (
                  <div key={`${idx}-${val}`} className="flex flex-col items-center gap-1.5">
                    <span className="h-4 font-mono text-[10px] font-semibold text-sky-400">
                      {isFront && isRear ? 'FRONT / REAR' : isFront ? 'FRONT' : isRear ? 'REAR' : ''}
                    </span>
                    <div
                      className={`w-16 h-16 rounded-lg border flex flex-col items-center justify-center font-mono tabular-nums transition-all duration-200 ${
                        isAction
                          ? 'bg-emerald-600 border-emerald-500 text-white scale-105'
                          : isHighlight
                            ? 'bg-sky-600 border-sky-500 text-white'
                            : 'bg-slate-800 border-slate-700 text-slate-100'
                      }`}
                    >
                      <span className="text-lg font-semibold">{val}</span>
                      <span
                        className={`text-[10px] ${
                          isAction || isHighlight ? 'text-white/85' : 'text-slate-400'
                        }`}
                      >
                        [{idx}]
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-xs font-medium text-emerald-400 pl-2 leading-tight">
              <div>Enqueue</div>
              <div className="font-mono text-[10px] text-slate-400">REAR</div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 flex items-center gap-4 text-xs text-slate-400 font-mono tabular-nums">
        <span>FIFO (First In, First Out)</span>
        <span aria-hidden="true">·</span>
        <span>Size {n} / {MAX_LINEAR_SIZE}</span>
      </div>
    </div>
  );
}

// ---------- LINKED LIST VISUALIZER ----------

export function LinkedListVisualizer({ snapshot }: { snapshot: LinkedListSnapshot }) {
  const { items, currentIndex, prevIndex, highlightIndex, foundIndex, visitedIndices = [], newValue } = snapshot;

  return (
    <div
      data-testid="linked-list-stage"
      className="w-full min-h-[300px] flex flex-col items-center justify-center py-6 px-4 gap-5"
    >
      {typeof newValue === 'number' && (
        <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-medium">
          <span>New node allocated:</span>
          <span className="font-mono font-semibold border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1 rounded-md">
            {newValue} | next
          </span>
        </div>
      )}

      {items.length === 0 ? (
        <div className="flex items-center gap-3 font-mono text-sm text-slate-400">
          <span className="font-semibold text-sky-400">HEAD</span>
          <ArrowRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
          <span className="border border-dashed border-slate-700 rounded-lg px-4 py-2">NULL</span>
        </div>
      ) : (
        <div className="w-full overflow-x-auto pb-2 flex justify-start sm:justify-center">
          <div className="flex items-center justify-center min-w-max px-4">
            <div className="flex flex-col items-center mr-2">
              <span className="font-mono text-[11px] font-semibold text-sky-400 mb-1">HEAD</span>
              <ArrowRight className="w-5 h-5 text-sky-400" aria-hidden="true" />
            </div>

            {items.map((val, idx) => {
              const isFound = foundIndex === idx;
              const isHighlight = highlightIndex === idx;
              const isCurrent = currentIndex === idx;
              const isPrev = prevIndex === idx;
              const isVisited = visitedIndices.includes(idx);
              const edgeActive =
                snapshot.edgeHighlight &&
                snapshot.edgeHighlight[0] === idx &&
                snapshot.edgeHighlight[1] === idx + 1;

              const boxStyle = isFound
                ? 'border-emerald-500 bg-emerald-600 text-white'
                : isHighlight
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-200'
                  : isCurrent
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                    : isPrev
                      ? 'border-amber-400 bg-amber-500/15 text-amber-200'
                      : isVisited
                        ? 'border-slate-500 bg-slate-800/80 text-slate-300'
                        : 'border-slate-700 bg-slate-800 text-slate-100';

              return (
                <div key={`${idx}-${val}`} className="flex items-center">
                  <div className="flex flex-col items-center gap-1">
                    <span className="h-4 font-mono text-[10px] font-semibold text-slate-300">
                      {isFound
                        ? 'FOUND'
                        : isCurrent
                          ? 'CURR'
                          : isPrev
                            ? 'PREV'
                            : isHighlight
                              ? 'UPDATED'
                              : ''}
                    </span>
                    <div
                      className={`flex items-stretch rounded-lg border-2 overflow-hidden font-mono transition-all duration-200 ${boxStyle}`}
                    >
                      <div className="w-12 h-12 flex items-center justify-center text-base font-semibold tabular-nums">
                        {val}
                      </div>
                      <div
                        className={`w-8 h-12 flex items-center justify-center text-[10px] border-l ${
                          isFound ? 'border-emerald-400 text-emerald-100' : 'border-slate-700 text-slate-400'
                        }`}
                      >
                        •
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                      idx {idx}
                    </span>
                  </div>

                  {/* Pointer arrow */}
                  <div className="w-10 flex items-center justify-center -mt-1">
                    <svg width="40" height="20" viewBox="0 0 40 20" aria-hidden="true">
                      <line
                        x1="2"
                        y1="10"
                        x2="31"
                        y2="10"
                        stroke={edgeActive ? '#38bdf8' : '#64748b'}
                        strokeWidth={edgeActive ? 2.5 : 1.75}
                      />
                      <polygon
                        points="30,5 39,10 30,15"
                        fill={edgeActive ? '#38bdf8' : '#64748b'}
                      />
                    </svg>
                  </div>
                </div>
              );
            })}

            <div className="px-3 py-2 border border-dashed border-slate-700 rounded-lg font-mono text-xs text-slate-400 -mt-1">
              NULL
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-slate-400 font-mono tabular-nums">
        <span>Singly Linked List</span>
        <span aria-hidden="true">·</span>
        <span>{items.length} node{items.length === 1 ? '' : 's'}</span>
      </div>
    </div>
  );
}

// ---------- BINARY SEARCH TREE VISUALIZER ----------

interface PositionedNode {
  value: number;
  x: number;
  y: number;
  parentX: number | null;
  parentY: number | null;
  parentValue: number | null;
}

function layoutBST(root: BSTNodeData | null, width: number): { nodes: PositionedNode[]; height: number } {
  if (!root) return { nodes: [], height: 260 };
  const nodes: PositionedNode[] = [];
  let maxDepth = 0;

  const visit = (
    node: BSTNodeData | null,
    depth: number,
    minX: number,
    maxX: number,
    parent: PositionedNode | null,
  ) => {
    if (!node) return;
    if (depth > maxDepth) maxDepth = depth;
    const x = (minX + maxX) / 2;
    const y = 48 + depth * 72;
    const pos: PositionedNode = {
      value: node.value,
      x,
      y,
      parentX: parent ? parent.x : null,
      parentY: parent ? parent.y : null,
      parentValue: parent ? parent.value : null,
    };
    nodes.push(pos);
    visit(node.left, depth + 1, minX, x, pos);
    visit(node.right, depth + 1, x, maxX, pos);
  };

  visit(root, 0, 28, width - 28, null);
  return { nodes, height: Math.max(280, maxDepth * 72 + 108) };
}

export function BSTVisualizer({ snapshot }: { snapshot: BSTSnapshot }) {
  const width = 680;
  const { nodes, height } = layoutBST(snapshot.root, width);
  const pathSet = new Set(snapshot.pathValues ?? []);
  const visitedSet = new Set(snapshot.visitedValues ?? []);

  return (
    <div
      data-testid="bst-stage"
      className="w-full min-h-[300px] flex flex-col items-center justify-center py-3 px-2 gap-3"
    >
      {nodes.length === 0 ? (
        <div className="border border-dashed border-slate-700 rounded-xl px-8 py-12 text-center text-sm text-slate-400">
          Tree is empty. Insert a number to build the Binary Search Tree.
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full max-w-[680px] mx-auto block"
            role="img"
            aria-label="Binary Search Tree diagram"
          >
            {/* Edges */}
            {nodes.map((node) => {
              if (node.parentX === null || node.parentY === null || node.parentValue === null) {
                return null;
              }
              const onPath = pathSet.has(node.value) && pathSet.has(node.parentValue);
              return (
                <line
                  key={`edge-${node.parentValue}-${node.value}`}
                  x1={node.parentX}
                  y1={node.parentY}
                  x2={node.x}
                  y2={node.y}
                  stroke={onPath ? '#38bdf8' : '#334155'}
                  strokeWidth={onPath ? 2.8 : 1.75}
                />
              );
            })}

            {/* Nodes */}
            {nodes.map((node) => {
              const isFound = snapshot.foundValue === node.value;
              const isInserted = snapshot.insertedValue === node.value;
              const isDeleted = snapshot.deletedValue === node.value;
              const isActive = snapshot.activeValue === node.value;
              const isVisited = visitedSet.has(node.value);

              let fill = '#1e293b';
              let stroke = '#475569';
              let textFill = '#f1f5f9';
              let subLabel = '';

              if (isFound) {
                fill = '#059669';
                stroke = '#34d399';
                textFill = '#ffffff';
                subLabel = 'FOUND';
              } else if (isInserted) {
                fill = '#059669';
                stroke = '#34d399';
                textFill = '#ffffff';
                subLabel = 'NEW';
              } else if (isDeleted) {
                fill = '#dc2626';
                stroke = '#f87171';
                textFill = '#ffffff';
                subLabel = 'DEL';
              } else if (isActive) {
                fill = '#0284c7';
                stroke = '#38bdf8';
                textFill = '#ffffff';
                subLabel = 'CURR';
              } else if (isVisited) {
                fill = '#0c4a6e';
                stroke = '#38bdf8';
                textFill = '#e0f2fe';
              }

              return (
                <g key={`node-${node.value}`} transform={`translate(${node.x}, ${node.y})`}>
                  <circle
                    r={22}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={2}
                    className="transition-colors duration-200"
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={textFill}
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {node.value}
                  </text>
                  {subLabel && (
                    <text
                      y={-30}
                      textAnchor="middle"
                      fill={isDeleted ? '#f87171' : isActive ? '#38bdf8' : '#34d399'}
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="DM Sans, sans-serif"
                    >
                      {subLabel}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {snapshot.traversalOutput && snapshot.traversalOutput.length > 0 && (
        <div className="w-full px-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="font-medium text-slate-400">Traversal output:</span>
          <span className="font-mono font-semibold text-sky-400 tabular-nums">
            {snapshot.traversalOutput.join(' → ')}
          </span>
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-slate-400 font-mono tabular-nums">
        <span>Binary Search Tree</span>
        <span aria-hidden="true">·</span>
        <span>{nodes.length} node{nodes.length === 1 ? '' : 's'}</span>
      </div>
    </div>
  );
}
