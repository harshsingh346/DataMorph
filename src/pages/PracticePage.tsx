import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import { CHALLENGES } from '../core/challenges';
import { LANGUAGE_LABELS, type LearningState } from '../core/types';

interface PracticePageProps {
  learning: LearningState;
  onSubmitAnswer: (
    challengeId: string,
    topic: string,
    selectedIndex: number,
    correct: boolean,
  ) => void;
}

const FILTERS = [
  { id: 'all', label: 'All Topics' },
  { id: 'stack', label: 'Stack' },
  { id: 'queue', label: 'Queue' },
  { id: 'linked-list', label: 'Linked List' },
  { id: 'bst', label: 'BST' },
  { id: 'sorting', label: 'Sorting' },
  { id: 'searching', label: 'Searching' },
  { id: 'complexity', label: 'Complexity' },
];

export function PracticePage({ learning, onSubmitAnswer }: PracticePageProps) {
  const [filter, setFilter] = useState('all');
  const [retryMap, setRetryMap] = useState<Record<string, boolean>>({});

  const filtered = CHALLENGES.filter((c) => {
    if (filter === 'all') return true;
    if (filter === 'sorting') return ['bubble', 'selection', 'insertion'].includes(c.topic);
    if (filter === 'searching') return ['linear-search', 'binary-search'].includes(c.topic);
    return c.topic === filter;
  });

  const correctCount = Object.values(learning.completedChallenges).filter((r) => r.correct).length;
  const attemptedCount = Object.keys(learning.completedChallenges).length;

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
            Practice Arena
          </h1>
          <p className="text-sm sm:text-base text-slate-400">
            Predict outputs, trace pointers, and verify complexity. Every answer is saved in this browser.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm font-mono tabular-nums text-slate-300">
          <span>Score: {correctCount} / {CHALLENGES.length}</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>Attempted: {attemptedCount}</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>Streak: {learning.streakCount}</span>
        </div>
      </div>

      {/* Topic filter tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg w-fit">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer transition-colors ${
              filter === f.id
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Challenges list */}
      <div className="space-y-5">
        {filtered.map((ch, idx) => {
          const record = learning.completedChallenges[ch.id];
          const showResult = Boolean(record) && !retryMap[ch.id];

          return (
            <article
              key={ch.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-slate-200">
                    Question {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{ch.topicLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ch.difficulty}</span>
                </div>
                {showResult && record && (
                  <span
                    className={`inline-flex items-center gap-1 font-medium ${
                      record.correct ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {record.correct ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        Review needed
                      </>
                    )}
                  </span>
                )}
              </div>

              <h2 className="text-base sm:text-lg font-semibold text-slate-100 leading-snug">
                {ch.prompt}
              </h2>

              {ch.snippet && (
                <div className="bg-slate-950 border border-slate-800 text-slate-100 rounded-lg px-4 py-3 font-mono text-xs leading-6 overflow-x-auto">
                  {ch.snippetLanguage && (
                    <div className="text-[10px] text-slate-400 mb-1">
                      {LANGUAGE_LABELS[ch.snippetLanguage]}
                    </div>
                  )}
                  <pre className="whitespace-pre">{ch.snippet}</pre>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                {ch.options.map((option, optIdx) => {
                  const isPicked = showResult && record?.selectedIndex === optIdx;
                  const isCorrectOpt = optIdx === ch.correctIndex;

                  let styleClass =
                    'border-slate-700 bg-slate-950/60 text-slate-200 hover:border-sky-500 hover:bg-sky-500/10';
                  if (showResult) {
                    if (isCorrectOpt) {
                      styleClass = 'border-emerald-500 bg-emerald-500/15 text-emerald-200 font-medium';
                    } else if (isPicked && !record?.correct) {
                      styleClass = 'border-rose-500 bg-rose-500/15 text-rose-200';
                    } else {
                      styleClass = 'border-slate-800 bg-slate-950/40 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={showResult}
                      onClick={() => {
                        setRetryMap((prev) => ({ ...prev, [ch.id]: false }));
                        onSubmitAnswer(ch.id, ch.topic, optIdx, optIdx === ch.correctIndex);
                      }}
                      className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center gap-3 ${
                        showResult ? 'cursor-default' : 'cursor-pointer'
                      } ${styleClass}`}
                    >
                      <span className="font-mono text-xs text-slate-400 shrink-0">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {showResult && (
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-start justify-between gap-3">
                  <p className="text-sm text-slate-300 leading-relaxed flex-1 min-w-[240px]">
                    <span className="font-semibold text-slate-100">Explanation: </span>
                    {ch.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={() => setRetryMap((prev) => ({ ...prev, [ch.id]: true }))}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Try again
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
