import { Download, Play, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { CHALLENGES } from '../core/challenges';
import { formatRelativeTime } from '../core/storage';
import {
  LANGUAGE_LABELS,
  type LearningState,
  type SavedExperiment,
} from '../core/types';

interface HistoryPageProps {
  learning: LearningState;
  onReplayExperiment: (exp: SavedExperiment) => void;
  onDeleteExperiment: (id: string) => void;
  onClearHistory: () => void;
}

const ALL_TOPICS = [
  { id: 'stack', label: 'Stack' },
  { id: 'queue', label: 'Queue' },
  { id: 'linked-list', label: 'Linked List' },
  { id: 'bst', label: 'BST' },
  { id: 'bubble', label: 'Bubble Sort' },
  { id: 'selection', label: 'Selection Sort' },
  { id: 'insertion', label: 'Insertion Sort' },
  { id: 'linear-search', label: 'Linear Search' },
  { id: 'binary-search', label: 'Binary Search' },
];

export function HistoryPage({
  learning,
  onReplayExperiment,
  onDeleteExperiment,
  onClearHistory,
}: HistoryPageProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  const solvedCount = Object.values(learning.completedChallenges).filter((c) => c.correct).length;
  const masteryPct = Math.round((learning.exploredTopics.length / ALL_TOPICS.length) * 100);
  const quizPct = Math.round((solvedCount / CHALLENGES.length) * 100);

  const handleExportJSON = () => {
    const payload = JSON.stringify(learning, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `datamorph-history-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
            Learning History
          </h1>
          <p className="text-sm sm:text-base text-slate-400">
            Saved Time-Travel traces, completed practice challenges, and local progress stored in your browser.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportJSON}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Export JSON
          </button>

          {confirmClear ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearHistory();
                  setConfirmClear(false);
                }}
                className="px-3.5 py-2 text-xs font-medium rounded-lg bg-rose-600 text-white hover:bg-rose-500 whitespace-nowrap cursor-pointer"
              >
                Confirm Clear
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-3 py-2 text-xs font-medium rounded-lg text-slate-300 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-rose-500/40 text-rose-400 hover:bg-rose-500/10 whitespace-nowrap cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              Clear Data
            </button>
          )}
        </div>
      </div>

      {/* Progress overview */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-semibold text-slate-100">Topic exploration</h2>
            <span className="font-mono text-sm font-semibold text-sky-400 tabular-nums">
              {learning.exploredTopics.length} / {ALL_TOPICS.length} ({masteryPct}%)
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-500 transition-all duration-300"
              style={{ width: `${masteryPct}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
            {ALL_TOPICS.map((t) => {
              const done = learning.exploredTopics.includes(t.id);
              return (
                <span
                  key={t.id}
                  className={done ? 'font-medium text-emerald-400' : 'text-slate-500'}
                >
                  {done ? '✓ ' : '· '}
                  {t.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-semibold text-slate-100">Practice Arena accuracy</h2>
            <span className="font-mono text-sm font-semibold text-emerald-400 tabular-nums">
              {solvedCount} / {CHALLENGES.length} ({quizPct}%)
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${quizPct}%` }}
            />
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-300 font-mono tabular-nums">
            <span>Operations run: {learning.totalOperationsRun}</span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span>Current streak: {learning.streakCount}</span>
          </div>
        </div>
      </section>

      {/* Saved Time-Travel Experiments */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-50">Saved Experiments</h2>
        {learning.savedExperiments.length === 0 ? (
          <div className="bg-slate-900 border border-dashed border-slate-700 rounded-xl p-8 text-center text-sm text-slate-400">
            No saved traces yet. Click <strong className="text-slate-200">Save Trace</strong> inside the Data Structure Explorer or Algorithm Studio to replay any operation later.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {learning.savedExperiments.map((exp) => (
              <article
                key={exp.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>
                      {LANGUAGE_LABELS[exp.language]} · {exp.stepCount} steps
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatRelativeTime(exp.savedAt)}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-100">{exp.title}</h3>
                  <p className="text-sm text-slate-300">{exp.summary}</p>
                  {exp.initialInput && (
                    <div className="text-xs font-mono text-slate-400 truncate pt-1">
                      Input: [{exp.initialInput}]
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => onReplayExperiment(exp)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-500 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Replay Trace
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteExperiment(exp.id)}
                    aria-label={`Delete saved trace ${exp.title}`}
                    className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-400 hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Recent Activity Log */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-50">Recent Activity</h2>
        {learning.recentActivity.length === 0 ? (
          <p className="text-sm text-slate-400 py-4 border-y border-slate-800">
            Activity will appear here as you run operations and solve challenges.
          </p>
        ) : (
          <ul className="divide-y divide-slate-800 bg-slate-900 rounded-xl border border-slate-800 px-5">
            {learning.recentActivity.map((item) => (
              <li key={item.id} className="py-3.5 flex flex-wrap items-baseline justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <span className="font-medium text-slate-100">{item.title}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                  <span className="text-slate-400">{item.detail}</span>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                  {formatRelativeTime(item.timestamp)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
