import { ArrowRight, Binary, GitCommitHorizontal, Layers, ListEnd, Play, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CHALLENGES } from '../core/challenges';
import { formatRelativeTime } from '../core/storage';
import {
  LANGUAGE_LABELS,
  type AlgorithmType,
  type Language,
  type LearningState,
  type RouteId,
  type StructureType,
} from '../core/types';

interface DashboardPageProps {
  learning: LearningState;
  onNavigate: (route: RouteId) => void;
  onOpenStructure: (structure: StructureType) => void;
  onOpenAlgorithm: (algorithm: AlgorithmType) => void;
  onLanguageChange: (lang: Language) => void;
}

const PREVIEW_NODES = [12, 24, 36, 48];
const PREVIEW_CODE: Record<Language, string> = {
  python: `def search(head, target):\n    curr = head\n    while curr is not None:\n        if curr.value == target:\n            return curr\n        curr = curr.next`,
  javascript: `function search(head, target) {\n  let curr = head;\n  while (curr !== null) {\n    if (curr.value === target) return curr;\n    curr = curr.next;\n  }\n}`,
  c: `Node* search(Node* head, int target) {\n    Node* curr = head;\n    while (curr != NULL) {\n        if (curr->data == target) return curr;\n        curr = curr->next;\n    }\n}`,
  cpp: `Node* search(Node* head, int target) {\n    Node* curr = head;\n    while (curr != nullptr) {\n        if (curr->data == target) return curr;\n        curr = curr->next;\n    }\n}`,
};

export function DashboardPage({
  learning,
  onNavigate,
  onOpenStructure,
  onOpenAlgorithm,
  onLanguageChange,
}: DashboardPageProps) {
  const [previewIdx, setPreviewIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPreviewIdx((prev) => (prev + 1) % PREVIEW_NODES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const solvedCount = Object.values(learning.completedChallenges).filter((c) => c.correct).length;
  const topics = [
    {
      title: 'Stack (LIFO)',
      meta: 'Linear · O(1) push & pop',
      desc: 'Watch items stack vertically as the top pointer shifts with every push, pop, and peek.',
      Icon: Layers,
      action: () => onOpenStructure('stack'),
    },
    {
      title: 'Queue (FIFO)',
      meta: 'Linear · O(1) enqueue',
      desc: 'Track front and rear pointers across a horizontal lane as elements enter and leave in order.',
      Icon: ListEnd,
      action: () => onOpenStructure('queue'),
    },
    {
      title: 'Singly Linked List',
      meta: 'Pointer-based · Dynamic',
      desc: 'Step through pointer traversal, head/tail splicing, and node unlinking with live arrows.',
      Icon: GitCommitHorizontal,
      action: () => onOpenStructure('linked-list'),
    },
    {
      title: 'Binary Search Tree',
      meta: 'Hierarchical · O(log n) avg',
      desc: 'Inspect left/right comparisons, two-child deletion, and inorder, preorder, and postorder walks.',
      Icon: Binary,
      action: () => onOpenStructure('bst'),
    },
    {
      title: 'Sorting Algorithms',
      meta: 'Bubble · Selection · Insertion',
      desc: 'Compare adjacent swaps, minimum selection, and key shifting with speed controls and bar counts.',
      Icon: SlidersHorizontal,
      action: () => onOpenAlgorithm('bubble'),
    },
    {
      title: 'Searching Algorithms',
      meta: 'Linear · Binary Search',
      desc: 'See how binary search halves the active range on each step compared to sequential scanning.',
      Icon: Play,
      action: () => onOpenAlgorithm('binary-search'),
    },
  ];

  const previewLine = previewIdx === 2 ? 4 : 3;

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      {/* Split Hero with live interactive preview */}
      <section className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-slate-50">
              See every pointer move as your code runs.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[54ch]">
              DataMorph pairs interactive data structure and algorithm animations with step-by-step execution in Python, JavaScript, C, and C++. Rewind any operation with Time-Travel stepping.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('explorer')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              Open Explorer
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('algorithms')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500"
            >
              Try Algorithm Studio
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 pt-1">
            <span>Python</span>
            <span aria-hidden="true">·</span>
            <span>JavaScript</span>
            <span aria-hidden="true">·</span>
            <span>C</span>
            <span aria-hidden="true">·</span>
            <span>C++</span>
            <span aria-hidden="true">·</span>
            <span>Time-Travel history</span>
            <span aria-hidden="true">·</span>
            <span>Local browser progress</span>
          </div>
        </div>

        {/* Live Linked-List + Code Preview */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="px-5 py-3.5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <span className="text-xs font-medium text-slate-300 whitespace-nowrap">
              Live traversal preview — target 36
            </span>
            <div className="flex items-center gap-1 p-0.5 bg-slate-950 border border-slate-800 rounded-md w-fit">
              {(['python', 'javascript', 'c', 'cpp'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2 py-1 text-[11px] font-medium rounded whitespace-nowrap cursor-pointer transition-colors ${
                    learning.preferredLanguage === lang
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {LANGUAGE_LABELS[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="px-4 sm:px-5 py-8 flex items-center justify-start sm:justify-center overflow-x-auto bg-slate-900/80">
            <div className="flex items-center min-w-max">
              <span className="font-mono text-[11px] font-semibold text-sky-400 mr-2">HEAD</span>
              {PREVIEW_NODES.map((val, idx) => {
                const isActive = idx === previewIdx;
                const isFound = isActive && val === 36;
                return (
                  <div key={val} className="flex items-center">
                    <div className="flex flex-col items-center gap-1">
                      <span className="h-4 font-mono text-[10px] font-semibold text-sky-400">
                        {isFound ? 'FOUND' : isActive ? 'CURR' : ''}
                      </span>
                      <div
                        className={`flex rounded-lg border-2 overflow-hidden font-mono transition-all duration-300 ${
                          isFound
                            ? 'bg-emerald-600 border-emerald-400 text-white scale-105'
                            : isActive
                              ? 'bg-sky-600 border-sky-400 text-white scale-105'
                              : 'bg-slate-800 border-slate-700 text-slate-100'
                        }`}
                      >
                        <span className="w-12 h-11 flex items-center justify-center text-sm font-semibold tabular-nums">
                          {val}
                        </span>
                        <span
                          className={`w-6 h-11 flex items-center justify-center border-l text-[10px] ${
                            isActive ? 'border-white/30' : 'border-slate-700 text-slate-400'
                          }`}
                        >
                          •
                        </span>
                      </div>
                    </div>
                    <svg width="28" height="16" viewBox="0 0 28 16" aria-hidden="true" className="mt-4">
                      <line x1="2" y1="8" x2="21" y2="8" stroke={isActive ? '#38bdf8' : '#64748b'} strokeWidth="2" />
                      <polygon points="20,4 27,8 20,12" fill={isActive ? '#38bdf8' : '#64748b'} />
                    </svg>
                  </div>
                );
              })}
              <span className="mt-4 font-mono text-xs text-slate-400 border border-dashed border-slate-700 rounded px-2 py-1">
                NULL
              </span>
            </div>
          </div>

          <div className="bg-slate-950 text-slate-200 px-4 py-3 font-mono text-xs leading-5 overflow-x-auto border-t border-slate-800">
            {PREVIEW_CODE[learning.preferredLanguage].split('\n').map((line, i) => {
              const active = i + 1 === previewLine;
              return (
                <div
                  key={i}
                  className={`px-2 rounded ${active ? 'bg-sky-500/20 text-white' : 'text-slate-400'}`}
                >
                  <span className="inline-block w-5 text-slate-600 select-none tabular-nums">{i + 1}</span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-width 4-column learning progress strip */}
      <section aria-label="Learning progress summary" className="grid grid-cols-2 lg:grid-cols-4 border border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 bg-slate-900 rounded-xl">
        <div className="p-5 sm:p-6">
          <div className="text-xs font-medium text-slate-400">Topics explored</div>
          <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-50 tabular-nums">
            {learning.exploredTopics.length} / 9
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="text-xs font-medium text-slate-400">Operations traced</div>
          <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-50 tabular-nums">
            {learning.totalOperationsRun}
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="text-xs font-medium text-slate-400">Challenges solved</div>
          <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-50 tabular-nums">
            {solvedCount} / {CHALLENGES.length}
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="text-xs font-medium text-slate-400">Saved traces</div>
          <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-50 tabular-nums">
            {learning.savedExperiments.length}
          </div>
        </div>
      </section>

      {/* Topic Grid */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
              Choose a visualizer
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Jump directly into any structure or algorithm with sample data loaded.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('codelab')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap cursor-pointer"
          >
            Compare code & complexity
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {topics.map(({ title, meta, desc, Icon, action }) => (
            <button
              key={title}
              type="button"
              onClick={action}
              className="group text-left bg-slate-900 border border-slate-800 hover:border-sky-500/70 rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <Icon className="w-5 h-5 text-sky-400" aria-hidden="true" />
                  <ArrowRight
                    className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
                  <div className="mt-1 text-xs text-slate-400">{meta}</div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Split: Practice Callout + Recent Activity */}
      <section className="grid lg:grid-cols-12 gap-8 items-start pt-8 border-t border-slate-800">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-2xl font-bold text-slate-50">Ready to test your intuition?</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Predict stack tops, trace binary search midpoints, and verify Big-O behavior inside the Practice Arena. Your answers and streaks stay saved in this browser.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-100 text-sm font-medium hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Open Practice Arena
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">Recent activity</h2>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="text-xs font-medium text-sky-400 hover:underline cursor-pointer"
            >
              View full history
            </button>
          </div>

          {learning.recentActivity.length === 0 ? (
            <div className="py-6 border-y border-slate-800 text-sm text-slate-400">
              No operations recorded yet. Run your first visualization in the Explorer or Algorithm Studio to start building history.
            </div>
          ) : (
            <ul className="divide-y divide-slate-800 border-y border-slate-800">
              {learning.recentActivity.slice(0, 5).map((item) => (
                <li key={item.id} className="py-3 flex items-baseline justify-between gap-4 text-sm">
                  <div className="min-w-0">
                    <span className="font-medium text-slate-100">{item.title}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                    <span className="text-slate-400">{item.detail}</span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap shrink-0">
                    {formatRelativeTime(item.timestamp)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
