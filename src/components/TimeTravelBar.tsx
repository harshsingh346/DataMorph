import {
  ArrowLeftRight,
  Bookmark,
  Check,
  GitBranch,
  Pause,
  Play,
  PlusCircle,
  RotateCcw,
  Search,
  SkipBack,
  SkipForward,
  Trash2,
  XCircle,
} from 'lucide-react';
import type { ExecutionStep, StepTag } from '../core/types';

interface TimeTravelBarProps {
  steps: ExecutionStep[];
  currentIndex: number;
  isPlaying: boolean;
  speedMs: number;
  savedJustNow?: boolean;
  onStepChange: (index: number) => void;
  onTogglePlay: () => void;
  onReplay: () => void;
  onReset: () => void;
  onSpeedChange: (ms: number) => void;
  onSave?: () => void;
}

const TAG_META: Record<StepTag, { label: string; colorClass: string; Icon: typeof Check }> = {
  START: { label: 'Start', colorClass: 'text-slate-300', Icon: GitBranch },
  COMPARE: { label: 'Compare', colorClass: 'text-amber-400', Icon: Search },
  SWAP: { label: 'Swap', colorClass: 'text-rose-400', Icon: ArrowLeftRight },
  INSERT: { label: 'Insert', colorClass: 'text-emerald-400', Icon: PlusCircle },
  DELETE: { label: 'Delete', colorClass: 'text-rose-400', Icon: Trash2 },
  POINTER: { label: 'Pointer', colorClass: 'text-sky-400', Icon: GitBranch },
  FOUND: { label: 'Found', colorClass: 'text-emerald-400', Icon: Check },
  MISS: { label: 'Not Found', colorClass: 'text-rose-400', Icon: XCircle },
  VISIT: { label: 'Visit', colorClass: 'text-sky-400', Icon: Search },
  SORTED: { label: 'Sorted', colorClass: 'text-emerald-400', Icon: Check },
  DONE: { label: 'Complete', colorClass: 'text-emerald-400', Icon: Check },
};

const SPEED_OPTIONS: Array<{ label: string; ms: number }> = [
  { label: '0.5×', ms: 1600 },
  { label: '1.0×', ms: 900 },
  { label: '1.5×', ms: 550 },
  { label: '2.5×', ms: 280 },
];

export function TimeTravelBar({
  steps,
  currentIndex,
  isPlaying,
  speedMs,
  savedJustNow,
  onStepChange,
  onTogglePlay,
  onReplay,
  onReset,
  onSpeedChange,
  onSave,
}: TimeTravelBarProps) {
  const step = steps[currentIndex];
  const total = steps.length;
  const speedMultiplier =
    SPEED_OPTIONS.find((s) => s.ms === speedMs)?.label ?? '1.0×';

  if (!step || total === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-sm text-slate-400">
        Run an operation or algorithm to record Time-Travel execution steps.
      </div>
    );
  }

  const meta = TAG_META[step.tag];
  const Icon = meta.Icon;

  return (
    <section
      aria-label="Time-Travel step controller"
      className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4"
    >
      {/* Explanation row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className={`inline-flex items-center gap-1 ${meta.colorClass}`}>
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {meta.label}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-100">{step.title}</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{step.explanation}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span
            data-testid="step-counter"
            className="font-mono text-xs font-medium text-slate-300 tabular-nums whitespace-nowrap"
          >
            Step {currentIndex + 1} of {total}
          </span>
          {onSave && (
            <button
              type="button"
              onClick={onSave}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500 ${
                savedJustNow
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700'
              }`}
            >
              {savedJustNow ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  Save Trace
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Scrubber slider */}
      <div>
        <label htmlFor="time-travel-scrubber" className="sr-only">
          Step position ({currentIndex + 1} of {total})
        </label>
        <input
          id="time-travel-scrubber"
          type="range"
          min={0}
          max={Math.max(0, total - 1)}
          value={currentIndex}
          onChange={(e) => onStepChange(Number(e.target.value))}
          className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
        />
      </div>

      {/* Controls row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onStepChange(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            aria-label="Previous step"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
            Previous
          </button>

          <button
            type="button"
            onClick={currentIndex >= total - 1 && !isPlaying ? onReplay : onTogglePlay}
            aria-label={isPlaying ? 'Pause animation' : currentIndex >= total - 1 ? 'Replay animation' : 'Play animation'}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-500 whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                Pause
              </>
            ) : currentIndex >= total - 1 ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Replay
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Play
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onStepChange(Math.min(total - 1, currentIndex + 1))}
            disabled={currentIndex >= total - 1}
            aria-label="Next step"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            Next
            <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="Reset to first step"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg text-slate-300 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        {/* Labeled playback speed */}
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="font-medium whitespace-nowrap tabular-nums">
            Speed: {speedMultiplier}
          </span>
          <div className="flex items-center gap-0.5 p-0.5 bg-slate-950 border border-slate-800 rounded-lg">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.ms}
                type="button"
                onClick={() => onSpeedChange(opt.ms)}
                className={`px-2 py-1 text-xs font-mono rounded-md tabular-nums whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  speedMs === opt.ms
                    ? 'bg-slate-800 text-white font-medium'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
