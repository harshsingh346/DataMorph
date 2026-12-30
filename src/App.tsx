import { useCallback, useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import {
  createInitialState,
  loadLearningState,
  recordChallengeAnswer,
  recordOperation,
  saveExperimentRecord,
  saveLearningState,
  setPreferredLanguage,
} from './core/storage';
import type {
  AlgorithmType,
  Language,
  LearningState,
  OperationTrace,
  RouteId,
  SavedExperiment,
  StructureType,
} from './core/types';
import { AlgorithmStudioPage } from './pages/AlgorithmStudioPage';
import { CodeLabPage } from './pages/CodeLabPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExplorerPage } from './pages/ExplorerPage';
import { HistoryPage } from './pages/HistoryPage';
import { PracticePage } from './pages/PracticePage';

export default function App() {
  const [route, setRoute] = useState<RouteId>('dashboard');
  const [structure, setStructure] = useState<StructureType>('stack');
  const [algorithm, setAlgorithm] = useState<AlgorithmType>('bubble');
  const [learning, setLearning] = useState<LearningState>(() => loadLearningState());
  const [loadedStructureTrace, setLoadedStructureTrace] = useState<OperationTrace | null>(null);
  const [loadedAlgorithmTrace, setLoadedAlgorithmTrace] = useState<OperationTrace | null>(null);

  // Persist changes to browser LocalStorage
  useEffect(() => {
    saveLearningState(learning);
  }, [learning]);

  const navigate = (nextRoute: RouteId) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleLanguageChange = useCallback((lang: Language) => {
    setLearning((prev) => setPreferredLanguage(prev, lang));
  }, []);

  const handleOpenStructure = useCallback((st: StructureType) => {
    setStructure(st);
    navigate('explorer');
  }, []);

  const handleOpenAlgorithm = useCallback((alg: AlgorithmType) => {
    setAlgorithm(alg);
    navigate('algorithms');
  }, []);

  const handleOperationRun = useCallback((topic: string, title: string, detail: string) => {
    setLearning((prev) => recordOperation(prev, topic, title, detail, 'operation'));
  }, []);

  const handleAlgorithmRun = useCallback((topic: string, title: string, detail: string) => {
    setLearning((prev) => recordOperation(prev, topic, title, detail, 'algorithm'));
  }, []);

  const handleSaveExperiment = useCallback(
    (payload: Omit<SavedExperiment, 'id' | 'savedAt'>) => {
      setLearning((prev) => saveExperimentRecord(prev, payload));
    },
    [],
  );

  const handleChallengeSubmit = useCallback(
    (challengeId: string, topic: string, selectedIndex: number, correct: boolean) => {
      setLearning((prev) =>
        recordChallengeAnswer(prev, challengeId, topic, selectedIndex, correct),
      );
    },
    [],
  );

  const handleReplayExperiment = useCallback((exp: SavedExperiment) => {
    setLearning((prev) => setPreferredLanguage(prev, exp.language));
    if (exp.category === 'structure') {
      setStructure(exp.topic as StructureType);
      setLoadedStructureTrace(exp.trace);
      navigate('explorer');
    } else {
      setAlgorithm(exp.topic as AlgorithmType);
      setLoadedAlgorithmTrace(exp.trace);
      navigate('algorithms');
    }
  }, []);

  const handleDeleteExperiment = useCallback((id: string) => {
    setLearning((prev) => ({
      ...prev,
      savedExperiments: prev.savedExperiments.filter((e) => e.id !== id),
    }));
  }, []);

  const handleClearHistory = useCallback(() => {
    setLearning(createInitialState());
  }, []);

  const clearLoadedStructureTrace = useCallback(() => setLoadedStructureTrace(null), []);
  const clearLoadedAlgorithmTrace = useCallback(() => setLoadedAlgorithmTrace(null), []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1120] text-slate-100">
      <TopNav activeRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === 'dashboard' && (
          <DashboardPage
            learning={learning}
            onNavigate={navigate}
            onOpenStructure={handleOpenStructure}
            onOpenAlgorithm={handleOpenAlgorithm}
            onLanguageChange={handleLanguageChange}
          />
        )}

        {route === 'explorer' && (
          <ExplorerPage
            initialStructure={structure}
            language={learning.preferredLanguage}
            loadedTrace={loadedStructureTrace}
            onClearLoadedTrace={clearLoadedStructureTrace}
            onLanguageChange={handleLanguageChange}
            onStructureChange={setStructure}
            onOperationRun={handleOperationRun}
            onSaveExperiment={handleSaveExperiment}
          />
        )}

        {route === 'algorithms' && (
          <AlgorithmStudioPage
            initialAlgorithm={algorithm}
            language={learning.preferredLanguage}
            loadedTrace={loadedAlgorithmTrace}
            onClearLoadedTrace={clearLoadedAlgorithmTrace}
            onLanguageChange={handleLanguageChange}
            onAlgorithmChange={setAlgorithm}
            onAlgorithmRun={handleAlgorithmRun}
            onSaveExperiment={handleSaveExperiment}
          />
        )}

        {route === 'codelab' && (
          <CodeLabPage
            language={learning.preferredLanguage}
            onLanguageChange={handleLanguageChange}
          />
        )}

        {route === 'practice' && (
          <PracticePage
            learning={learning}
            onSubmitAnswer={handleChallengeSubmit}
          />
        )}

        {route === 'history' && (
          <HistoryPage
            learning={learning}
            onReplayExperiment={handleReplayExperiment}
            onDeleteExperiment={handleDeleteExperiment}
            onClearHistory={handleClearHistory}
          />
        )}
      </main>

      <footer className="mt-14 border-t border-slate-800 bg-slate-900/70">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold text-slate-100">DataMorph</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Data Structure & Algorithm Visualizer</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => navigate('explorer')} className="hover:text-slate-100 cursor-pointer">Explorer</button>
            <button type="button" onClick={() => navigate('algorithms')} className="hover:text-slate-100 cursor-pointer">Algorithms</button>
            <button type="button" onClick={() => navigate('codelab')} className="hover:text-slate-100 cursor-pointer">Code Lab</button>
            <button type="button" onClick={() => navigate('practice')} className="hover:text-slate-100 cursor-pointer">Practice</button>
            <button type="button" onClick={() => navigate('history')} className="hover:text-slate-100 cursor-pointer">History</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
