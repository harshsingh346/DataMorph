import type { ArraySnapshot } from '../core/types';

interface ArrayVisualizerProps {
  snapshot: ArraySnapshot;
  comparisons?: number;
  swaps?: number;
  mode: 'sorting' | 'searching';
}

export function ArrayVisualizer({ snapshot, comparisons = 0, swaps = 0, mode }: ArrayVisualizerProps) {
  const {
    items,
    activeIndices = [],
    compareIndices = [],
    swapIndices = [],
    sortedIndices = [],
    foundIndex = null,
    searchRange = null,
    midIndex = null,
    pivotValue = null,
  } = snapshot;

  const maxAbs = Math.max(...items.map((v) => Math.abs(v)), 1);

  return (
    <div
      data-testid="array-stage"
      className="w-full min-h-[300px] flex flex-col justify-between py-4 px-4 sm:px-6"
    >
      {/* Legend & live stats */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 pb-4 border-b border-slate-800">
        <div className="flex flex-wrap items-center gap-3 font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" aria-hidden="true" />
            Compare
          </span>
          {mode === 'sorting' && (
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-rose-500" aria-hidden="true" />
              Swap / Shift
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-sky-500" aria-hidden="true" />
            {mode === 'searching' ? 'Mid / Range' : 'Active'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" aria-hidden="true" />
            {mode === 'searching' ? 'Found' : 'Sorted'}
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono tabular-nums text-slate-200">
          <span>Comparisons: {comparisons}</span>
          {mode === 'sorting' && (
            <>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Swaps: {swaps}</span>
            </>
          )}
          {pivotValue !== null && (
            <>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-sky-400 font-semibold">Key: {pivotValue}</span>
            </>
          )}
        </div>
      </div>

      {/* Bar chart area */}
      <div className="flex-1 flex items-end justify-center gap-2 sm:gap-3 pt-10 pb-2 overflow-x-auto">
        {items.map((val, idx) => {
          const isFound = foundIndex === idx;
          const isSwap = swapIndices.includes(idx);
          const isCompare = compareIndices.includes(idx);
          const isMid = midIndex === idx;
          const isActive = activeIndices.includes(idx);
          const isSorted = sortedIndices.includes(idx);
          const inRange =
            !searchRange || (idx >= searchRange[0] && idx <= searchRange[1]);

          const barHeight = Math.max(26, Math.round((Math.abs(val) / maxAbs) * 190));

          let barClass = 'bg-slate-700 text-slate-100 border-slate-600';
          let topLabel = '';

          if (isFound) {
            barClass = 'bg-emerald-500 text-white border-emerald-400';
            topLabel = 'OK';
          } else if (isSwap) {
            barClass = 'bg-rose-500 text-white border-rose-400';
            topLabel = 'SWP';
          } else if (isCompare) {
            barClass = 'bg-amber-400 text-slate-950 border-amber-300';
            topLabel = 'CMP';
          } else if (isMid) {
            barClass = 'bg-sky-500 text-white border-sky-400';
            topLabel = 'MID';
          } else if (isActive) {
            barClass = 'bg-sky-500 text-white border-sky-400';
            topLabel = 'KEY';
          } else if (isSorted) {
            barClass = 'bg-emerald-500/80 text-white border-emerald-400/80';
          } else if (searchRange && inRange) {
            barClass = 'bg-sky-500/20 text-sky-200 border-sky-400/50';
          } else if (searchRange && !inRange) {
            barClass = 'bg-slate-800/60 text-slate-500 border-slate-800 opacity-40';
          }

          return (
            <div
              key={`${idx}`}
              className="flex flex-col items-center gap-1.5 min-w-[30px] sm:min-w-[40px] flex-1 max-w-[60px]"
            >
              <span className="h-4 font-mono text-[10px] font-semibold text-slate-300 tabular-nums">
                {topLabel}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-100 tabular-nums">
                {val}
              </span>
              <div
                style={{ height: `${barHeight}px` }}
                className={`w-full rounded-t-md border transition-all duration-200 ${barClass}`}
                aria-label={`Index ${idx}, value ${val}${topLabel ? `, ${topLabel}` : ''}`}
              />
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                {idx}
              </span>
              {searchRange && (
                <span className="h-3.5 font-mono text-[9px] font-semibold text-sky-400">
                  {idx === searchRange[0] && idx === searchRange[1]
                    ? 'L/H'
                    : idx === searchRange[0]
                      ? 'L'
                      : idx === searchRange[1]
                        ? 'H'
                        : ''}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer descriptor */}
      {searchRange && (
        <div className="pt-2 text-center font-mono text-xs text-sky-400 tabular-nums">
          Active search range: [{searchRange[0]}, {searchRange[1]}]
        </div>
      )}
    </div>
  );
}
