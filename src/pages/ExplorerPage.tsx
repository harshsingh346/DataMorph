import { RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CodeExecutionPanel } from '../components/CodeExecutionPanel';
import {
  BSTVisualizer,
  LinkedListVisualizer,
  QueueVisualizer,
  StackVisualizer,
} from '../components/StructureVisualizer';
import { TimeTravelBar } from '../components/TimeTravelBar';
import {
  bstDelete,
  bstInsert,
  bstSearch,
  bstTraverse,
  buildBSTFromValues,
  llDelete,
  llInsertAt,
  llInsertHead,
  llInsertTail,
  llSearch,
  llTraverse,
  parseNumberInput,
  queueDequeue,
  queueEnqueue,
  queuePeek,
  stackPeek,
  stackPop,
  stackPush,
} from '../core/structures';
import {
  STRUCTURE_LABELS,
  type BSTNodeData,
  type Language,
  type OperationKey,
  type OperationTrace,
  type StructureType,
} from '../core/types';

interface ExplorerPageProps {
  initialStructure: StructureType;
  language: Language;
  loadedTrace?: OperationTrace | null;
  onClearLoadedTrace: () => void;
  onLanguageChange: (lang: Language) => void;
  onStructureChange: (structure: StructureType) => void;
  onOperationRun: (topic: string, title: string, detail: string) => void;
  onSaveExperiment: (payload: {
    category: 'structure';
    topic: StructureType;
    operationKey: OperationKey;
    title: string;
    summary: string;
    stepCount: number;
    language: Language;
    initialInput: string;
    trace: OperationTrace;
  }) => void;
}

const DEFAULT_STACK = [14, 28, 42];
const DEFAULT_QUEUE = [10, 25, 40];
const DEFAULT_LIST = [12, 24, 36, 48];
const DEFAULT_BST_VALUES = [50, 30, 70, 20, 40, 60, 80];

const STRUCTURES: StructureType[] = ['stack', 'queue', 'linked-list', 'bst'];

export function ExplorerPage({
  initialStructure,
  language,
  loadedTrace,
  onClearLoadedTrace,
  onLanguageChange,
  onStructureChange,
  onOperationRun,
  onSaveExperiment,
}: ExplorerPageProps) {
  const [structure, setStructure] = useState<StructureType>(initialStructure);
  const [stackItems, setStackItems] = useState<number[]>(DEFAULT_STACK);
  const [queueItems, setQueueItems] = useState<number[]>(DEFAULT_QUEUE);
  const [listItems, setListItems] = useState<number[]>(DEFAULT_LIST);
  const [bstRoot, setBstRoot] = useState<BSTNodeData | null>(() =>
    buildBSTFromValues(DEFAULT_BST_VALUES),
  );

  const [valueInput, setValueInput] = useState('55');
  const [indexInput, setIndexInput] = useState('1');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [trace, setTrace] = useState<OperationTrace | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(900);
  const [savedJustNow, setSavedJustNow] = useState(false);

  // Sync external navigation into structure tab
  useEffect(() => {
    setStructure(initialStructure);
    setErrorMsg(null);
    setIsPlaying(false);
    setSavedJustNow(false);
  }, [initialStructure]);

  // Apply loaded experiment trace from History
  useEffect(() => {
    if (loadedTrace) {
      setTrace(loadedTrace);
      setStepIdx(0);
      setIsPlaying(false);
      onClearLoadedTrace();
    }
  }, [loadedTrace, onClearLoadedTrace]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying || !trace) return;
    if (stepIdx >= trace.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, trace.steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(id);
  }, [isPlaying, stepIdx, trace, speedMs]);

  const applyTrace = (nextTrace: OperationTrace, labelPrefix: string) => {
    setTrace(nextTrace);
    setStepIdx(0);
    setSavedJustNow(false);
    setIsPlaying(nextTrace.steps.length > 1 && !nextTrace.error);
    setErrorMsg(nextTrace.error ?? null);
    onOperationRun(structure, `${labelPrefix}: ${nextTrace.label}`, nextTrace.summary);
  };

  const handleSelectStructure = (next: StructureType) => {
    setStructure(next);
    onStructureChange(next);
    setTrace(null);
    setStepIdx(0);
    setIsPlaying(false);
    setErrorMsg(null);
    setSavedJustNow(false);
  };

  const requireValue = (): number | null => {
    const parsed = parseNumberInput(valueInput);
    if (!parsed.ok) {
      setErrorMsg(parsed.error);
      return null;
    }
    setErrorMsg(null);
    return parsed.value;
  };

  const requireIndex = (): number | null => {
    const parsed = parseNumberInput(indexInput);
    if (!parsed.ok) {
      setErrorMsg(`Index: ${parsed.error}`);
      return null;
    }
    setErrorMsg(null);
    return parsed.value;
  };

  const handleResetSample = () => {
    setIsPlaying(false);
    setTrace(null);
    setStepIdx(0);
    setErrorMsg(null);
    setSavedJustNow(false);
    if (structure === 'stack') setStackItems(DEFAULT_STACK);
    if (structure === 'queue') setQueueItems(DEFAULT_QUEUE);
    if (structure === 'linked-list') setListItems(DEFAULT_LIST);
    if (structure === 'bst') setBstRoot(buildBSTFromValues(DEFAULT_BST_VALUES));
  };

  const handleSave = () => {
    if (!trace) return;
    const initialInput =
      structure === 'stack'
        ? stackItems.join(', ')
        : structure === 'queue'
          ? queueItems.join(', ')
          : structure === 'linked-list'
            ? listItems.join(', ')
            : DEFAULT_BST_VALUES.join(', ');
    onSaveExperiment({
      category: 'structure',
      topic: structure,
      operationKey: trace.operationKey,
      title: `${STRUCTURE_LABELS[structure]} — ${trace.label}`,
      summary: trace.summary,
      stepCount: trace.steps.length,
      language,
      initialInput,
      trace,
    });
    setSavedJustNow(true);
  };

  const defaultOpKey: OperationKey =
    structure === 'stack'
      ? 'stack-push'
      : structure === 'queue'
        ? 'queue-enqueue'
        : structure === 'linked-list'
          ? 'll-insert-tail'
          : 'bst-insert';

  const currentStep = trace?.steps[stepIdx];
  const activeOpKey = trace?.operationKey ?? defaultOpKey;

  const renderVisual = () => {
    if (currentStep) {
      if (currentStep.snapshot.kind === 'stack') return <StackVisualizer snapshot={currentStep.snapshot} />;
      if (currentStep.snapshot.kind === 'queue') return <QueueVisualizer snapshot={currentStep.snapshot} />;
      if (currentStep.snapshot.kind === 'linked-list') return <LinkedListVisualizer snapshot={currentStep.snapshot} />;
      if (currentStep.snapshot.kind === 'bst') return <BSTVisualizer snapshot={currentStep.snapshot} />;
    }

    if (structure === 'stack') return <StackVisualizer snapshot={{ kind: 'stack', items: stackItems }} />;
    if (structure === 'queue') return <QueueVisualizer snapshot={{ kind: 'queue', items: queueItems }} />;
    if (structure === 'linked-list') return <LinkedListVisualizer snapshot={{ kind: 'linked-list', items: listItems }} />;
    return <BSTVisualizer snapshot={{ kind: 'bst', root: bstRoot }} />;
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 space-y-4">
      {/* Header + Structure Selector */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
            Data Structure Explorer
          </h1>
          <p className="text-sm text-slate-400">
            Perform operations and inspect every pointer update in Python, JavaScript, C, and C++.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Choose data structure"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg"
        >
          {STRUCTURES.map((st) => (
            <button
              key={st}
              type="button"
              role="tab"
              aria-selected={structure === st}
              onClick={() => handleSelectStructure(st)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                structure === st
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {STRUCTURE_LABELS[st]}
            </button>
          ))}
        </div>
      </div>

      {/* Controls toolbar */}
      <section aria-label="Operation controls" className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="ds-value-input" className="text-xs font-medium text-slate-300">
              Value (integer)
            </label>
            <input
              id="ds-value-input"
              type="text"
              inputMode="numeric"
              value={valueInput}
              onChange={(e) => setValueInput(e.target.value)}
              placeholder="e.g. 42"
              className="w-28 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500 focus:outline-2 focus:outline-sky-500 focus:border-sky-500"
            />
          </div>

          {structure === 'linked-list' && (
            <div className="flex flex-col gap-1">
              <label htmlFor="ds-index-input" className="text-xs font-medium text-slate-300">
                Index
              </label>
              <input
                id="ds-index-input"
                type="text"
                inputMode="numeric"
                value={indexInput}
                onChange={(e) => setIndexInput(e.target.value)}
                placeholder="0"
                className="w-20 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500 focus:outline-2 focus:outline-sky-500 focus:border-sky-500"
              />
            </div>
          )}

          {/* Structure-specific action buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {structure === 'stack' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = stackPush(stackItems, val);
                    setStackItems(res.items);
                    applyTrace(res.trace, 'Stack');
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-500 whitespace-nowrap cursor-pointer"
                >
                  Push
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const res = stackPop(stackItems);
                    setStackItems(res.items);
                    applyTrace(res.trace, 'Stack');
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 border border-slate-700 text-slate-100 hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                >
                  Pop
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const res = stackPeek(stackItems);
                    applyTrace(res.trace, 'Stack');
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Peek
                </button>
              </>
            )}

            {structure === 'queue' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = queueEnqueue(queueItems, val);
                    setQueueItems(res.items);
                    applyTrace(res.trace, 'Queue');
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-500 whitespace-nowrap cursor-pointer"
                >
                  Enqueue
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const res = queueDequeue(queueItems);
                    setQueueItems(res.items);
                    applyTrace(res.trace, 'Queue');
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 border border-slate-700 text-slate-100 hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                >
                  Dequeue
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const res = queuePeek(queueItems);
                    applyTrace(res.trace, 'Queue');
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Front Peek
                </button>
              </>
            )}

            {structure === 'linked-list' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = llInsertHead(listItems, val);
                    setListItems(res.items);
                    applyTrace(res.trace, 'Linked List');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-500 whitespace-nowrap cursor-pointer"
                >
                  Insert Head
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = llInsertTail(listItems, val);
                    setListItems(res.items);
                    applyTrace(res.trace, 'Linked List');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg bg-slate-800 border border-slate-700 text-slate-100 hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                >
                  Insert Tail
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    const idx = requireIndex();
                    if (val === null || idx === null) return;
                    const res = llInsertAt(listItems, idx, val);
                    setListItems(res.items);
                    applyTrace(res.trace, 'Linked List');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Insert At
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = llDelete(listItems, val);
                    setListItems(res.items);
                    applyTrace(res.trace, 'Linked List');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg border border-rose-500/40 text-rose-400 hover:bg-rose-500/10 whitespace-nowrap cursor-pointer"
                >
                  Delete
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = llSearch(listItems, val);
                    applyTrace(res.trace, 'Linked List');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const res = llTraverse(listItems);
                    applyTrace(res.trace, 'Linked List');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Traverse
                </button>
              </>
            )}

            {structure === 'bst' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = bstInsert(bstRoot, val);
                    setBstRoot(res.root);
                    applyTrace(res.trace, 'BST');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-500 whitespace-nowrap cursor-pointer"
                >
                  Insert
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = bstSearch(bstRoot, val);
                    applyTrace(res.trace, 'BST');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const val = requireValue();
                    if (val === null) return;
                    const res = bstDelete(bstRoot, val);
                    setBstRoot(res.root);
                    applyTrace(res.trace, 'BST');
                  }}
                  className="px-3.5 py-2 text-sm font-medium rounded-lg border border-rose-500/40 text-rose-400 hover:bg-rose-500/10 whitespace-nowrap cursor-pointer"
                >
                  Delete
                </button>
                <button
                  type="button"
                  onClick={() => applyTrace(bstTraverse(bstRoot, 'inorder').trace, 'BST')}
                  className="px-3 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Inorder
                </button>
                <button
                  type="button"
                  onClick={() => applyTrace(bstTraverse(bstRoot, 'preorder').trace, 'BST')}
                  className="px-3 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Preorder
                </button>
                <button
                  type="button"
                  onClick={() => applyTrace(bstTraverse(bstRoot, 'postorder').trace, 'BST')}
                  className="px-3 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                >
                  Postorder
                </button>
              </>
            )}

            <button
              type="button"
              onClick={handleResetSample}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg text-slate-300 hover:bg-slate-800 whitespace-nowrap cursor-pointer ml-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Sample
            </button>
          </div>
        </div>

        {errorMsg && (
          <p role="alert" className="text-xs font-medium text-rose-400">
            {errorMsg}
          </p>
        )}
      </section>

      {/* Two-zone interactive sandbox */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="px-5 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-200">{STRUCTURE_LABELS[structure]} Canvas</span>
            {trace && (
              <span className="font-mono text-sky-400">
                {trace.label}
              </span>
            )}
          </div>
          <div className="flex-1 flex items-center justify-center">{renderVisual()}</div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <CodeExecutionPanel
            operationKey={activeOpKey}
            language={language}
            onLanguageChange={onLanguageChange}
            activeLine={currentStep?.lines[language]}
            variables={currentStep?.variables}
            stepTitle={currentStep?.title}
          />
        </div>
      </div>

      {/* Time-Travel controller */}
      <TimeTravelBar
        steps={trace?.steps ?? []}
        currentIndex={stepIdx}
        isPlaying={isPlaying}
        speedMs={speedMs}
        savedJustNow={savedJustNow}
        onStepChange={(idx) => {
          setIsPlaying(false);
          setStepIdx(idx);
        }}
        onTogglePlay={() => setIsPlaying((prev) => !prev)}
        onReplay={() => {
          setStepIdx(0);
          setIsPlaying(true);
        }}
        onReset={() => {
          setIsPlaying(false);
          setStepIdx(0);
        }}
        onSpeedChange={setSpeedMs}
        onSave={trace ? handleSave : undefined}
      />
    </div>
  );
}
