import { Play, Shuffle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ArrayVisualizer } from '../components/ArrayVisualizer';
import { CodeExecutionPanel } from '../components/CodeExecutionPanel';
import { TimeTravelBar } from '../components/TimeTravelBar';
import {
  binarySearchTrace,
  bubbleSortTrace,
  insertionSortTrace,
  linearSearchTrace,
  selectionSortTrace,
} from '../core/algorithms';
import { parseNumberInput, parseNumberList } from '../core/structures';
import {
  ALGORITHM_LABELS,
  type AlgorithmType,
  type Language,
  type OperationKey,
  type OperationTrace,
} from '../core/types';

interface AlgorithmStudioPageProps {
  initialAlgorithm: AlgorithmType;
  language: Language;
  loadedTrace?: OperationTrace | null;
  onClearLoadedTrace: () => void;
  onLanguageChange: (lang: Language) => void;
  onAlgorithmChange: (alg: AlgorithmType) => void;
  onAlgorithmRun: (topic: string, title: string, detail: string) => void;
  onSaveExperiment: (payload: {
    category: 'algorithm';
    topic: AlgorithmType;
    operationKey: OperationKey;
    title: string;
    summary: string;
    stepCount: number;
    language: Language;
    initialInput: string;
    targetValue?: number;
    trace: OperationTrace;
  }) => void;
}

const ALGORITHMS: AlgorithmType[] = [
  'bubble',
  'selection',
  'insertion',
  'linear-search',
  'binary-search',
];

const DEFAULT_SORT_ARRAY = '42, 17, 64, 9, 31, 25, 12';
const DEFAULT_SEARCH_ARRAY = '7, 14, 19, 23, 35, 48, 56, 72';

const OP_KEY_MAP: Record<AlgorithmType, OperationKey> = {
  bubble: 'sort-bubble',
  selection: 'sort-selection',
  insertion: 'sort-insertion',
  'linear-search': 'search-linear',
  'binary-search': 'search-binary',
};

export function AlgorithmStudioPage({
  initialAlgorithm,
  language,
  loadedTrace,
  onClearLoadedTrace,
  onLanguageChange,
  onAlgorithmChange,
  onAlgorithmRun,
  onSaveExperiment,
}: AlgorithmStudioPageProps) {
  const [algorithm, setAlgorithm] = useState<AlgorithmType>(initialAlgorithm);
  const [arrayInput, setArrayInput] = useState<string>(
    initialAlgorithm.includes('search') ? DEFAULT_SEARCH_ARRAY : DEFAULT_SORT_ARRAY,
  );
  const [targetInput, setTargetInput] = useState('23');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [trace, setTrace] = useState<OperationTrace>(() =>
    initialAlgorithm === 'binary-search'
      ? binarySearchTrace([7, 14, 19, 23, 35, 48, 56, 72], 23)
      : initialAlgorithm === 'linear-search'
        ? linearSearchTrace([7, 14, 19, 23, 35, 48, 56, 72], 23)
        : initialAlgorithm === 'selection'
          ? selectionSortTrace([42, 17, 64, 9, 31, 25, 12])
          : initialAlgorithm === 'insertion'
            ? insertionSortTrace([42, 17, 64, 9, 31, 25, 12])
            : bubbleSortTrace([42, 17, 64, 9, 31, 25, 12]),
  );
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(900);
  const [savedJustNow, setSavedJustNow] = useState(false);

  const isSearching = algorithm === 'linear-search' || algorithm === 'binary-search';

  const generateTraceFor = (alg: AlgorithmType, arr: number[], target: number): OperationTrace => {
    switch (alg) {
      case 'bubble':
        return bubbleSortTrace(arr);
      case 'selection':
        return selectionSortTrace(arr);
      case 'insertion':
        return insertionSortTrace(arr);
      case 'linear-search':
        return linearSearchTrace(arr, target);
      case 'binary-search':
        return binarySearchTrace(arr, target);
    }
  };

  useEffect(() => {
    setAlgorithm(initialAlgorithm);
  }, [initialAlgorithm]);

  useEffect(() => {
    if (loadedTrace) {
      setTrace(loadedTrace);
      setStepIdx(0);
      setIsPlaying(false);
      onClearLoadedTrace();
    }
  }, [loadedTrace, onClearLoadedTrace]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= trace.steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, trace.steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(id);
  }, [isPlaying, stepIdx, trace, speedMs]);

  const handleSelectAlg = (nextAlg: AlgorithmType) => {
    setAlgorithm(nextAlg);
    onAlgorithmChange(nextAlg);
    setErrorMsg(null);
    setIsPlaying(false);
    setSavedJustNow(false);

    const nextIsSearch = nextAlg === 'linear-search' || nextAlg === 'binary-search';
    const seedStr = nextIsSearch ? DEFAULT_SEARCH_ARRAY : DEFAULT_SORT_ARRAY;
    setArrayInput(seedStr);
    const parsed = parseNumberList(seedStr, 2, 12);
    const targetNum = parseNumberInput(targetInput);
    if (parsed.ok) {
      const nextTrace = generateTraceFor(nextAlg, parsed.values, targetNum.ok ? targetNum.value : 23);
      setTrace(nextTrace);
      setStepIdx(0);
    }
  };

  const handleRun = () => {
    const parsedList = parseNumberList(arrayInput, 2, 12);
    if (!parsedList.ok) {
      setErrorMsg(parsedList.error);
      return;
    }
    let targetVal = 0;
    if (isSearching) {
      const parsedTarget = parseNumberInput(targetInput);
      if (!parsedTarget.ok) {
        setErrorMsg(`Target: ${parsedTarget.error}`);
        return;
      }
      targetVal = parsedTarget.value;
    }
    setErrorMsg(null);
    setSavedJustNow(false);
    const nextTrace = generateTraceFor(algorithm, parsedList.values, targetVal);
    setTrace(nextTrace);
    setStepIdx(0);
    setIsPlaying(true);
    onAlgorithmRun(algorithm, ALGORITHM_LABELS[algorithm], nextTrace.summary);
  };

  const handleRandomize = () => {
    const size = 8;
    const nums = Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 8);
    if (algorithm === 'binary-search') {
      nums.sort((a, b) => a - b);
    }
    const nextStr = nums.join(', ');
    setArrayInput(nextStr);
    const chosenTarget = nums[Math.floor(Math.random() * nums.length)];
    if (isSearching) {
      setTargetInput(String(chosenTarget));
    }
    setErrorMsg(null);
    setSavedJustNow(false);
    const nextTrace = generateTraceFor(algorithm, nums, chosenTarget);
    setTrace(nextTrace);
    setStepIdx(0);
    setIsPlaying(false);
  };

  const handleSave = () => {
    const parsedTarget = parseNumberInput(targetInput);
    onSaveExperiment({
      category: 'algorithm',
      topic: algorithm,
      operationKey: OP_KEY_MAP[algorithm],
      title: `${ALGORITHM_LABELS[algorithm]}${isSearching && parsedTarget.ok ? ` (target ${parsedTarget.value})` : ''}`,
      summary: trace.summary,
      stepCount: trace.steps.length,
      language,
      initialInput: arrayInput,
      targetValue: isSearching && parsedTarget.ok ? parsedTarget.value : undefined,
      trace,
    });
    setSavedJustNow(true);
  };

  const currentStep = trace.steps[stepIdx] ?? trace.steps[0];
  const arrSnapshot = currentStep.snapshot.kind === 'array'
    ? currentStep.snapshot
    : { kind: 'array' as const, items: [] };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 space-y-4">
      {/* Header + algorithm switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
            Algorithm Studio
          </h1>
          <p className="text-sm text-slate-400">
            Step through comparisons, swaps, and binary search bounds alongside live code.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Choose algorithm"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg"
        >
          {ALGORITHMS.map((alg) => (
            <button
              key={alg}
              type="button"
              role="tab"
              aria-selected={algorithm === alg}
              onClick={() => handleSelectAlg(alg)}
              className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                algorithm === alg
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {ALGORITHM_LABELS[alg]}
            </button>
          ))}
        </div>
      </div>

      {/* Input toolbar */}
      <section aria-label="Algorithm input controls" className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[220px] flex flex-col gap-1">
            <label htmlFor="alg-array-input" className="text-xs font-medium text-slate-300">
              Dataset (comma-separated integers)
            </label>
            <input
              id="alg-array-input"
              type="text"
              value={arrayInput}
              onChange={(e) => setArrayInput(e.target.value)}
              placeholder="42, 17, 64, 9, 31"
              className="w-full px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500 focus:outline-2 focus:outline-sky-500 focus:border-sky-500"
            />
          </div>

          {isSearching && (
            <div className="flex flex-col gap-1">
              <label htmlFor="alg-target-input" className="text-xs font-medium text-slate-300">
                Target value
              </label>
              <input
                id="alg-target-input"
                type="text"
                inputMode="numeric"
                value={targetInput}
                onChange={(e) => setTargetInput(e.target.value)}
                placeholder="23"
                className="w-28 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-700 bg-slate-950 text-slate-100 placeholder:text-slate-500 focus:outline-2 focus:outline-sky-500 focus:border-sky-500"
              />
            </div>
          )}

          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg bg-sky-600 text-white hover:bg-sky-500 whitespace-nowrap cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            Run & Animate
          </button>

          <button
            type="button"
            onClick={handleRandomize}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700 whitespace-nowrap cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            Randomize
          </button>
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
            <span className="font-medium text-slate-200">{ALGORITHM_LABELS[algorithm]}</span>
            <span className="font-mono text-slate-400 tabular-nums">
              {arrSnapshot.items.length} elements
            </span>
          </div>
          <ArrayVisualizer
            snapshot={arrSnapshot}
            comparisons={currentStep.comparisons}
            swaps={currentStep.swaps}
            mode={isSearching ? 'searching' : 'sorting'}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <CodeExecutionPanel
            operationKey={OP_KEY_MAP[algorithm]}
            language={language}
            onLanguageChange={onLanguageChange}
            activeLine={currentStep.lines[language]}
            variables={currentStep.variables}
            stepTitle={currentStep.title}
          />
        </div>
      </div>

      {/* Time-Travel bar */}
      <TimeTravelBar
        steps={trace.steps}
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
        onSave={handleSave}
      />
    </div>
  );
}
