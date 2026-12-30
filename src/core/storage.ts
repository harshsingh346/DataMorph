import type { ActivityItem, Language, LearningState, SavedExperiment } from './types';

export const STORAGE_KEY = 'datamorph_learning_state_v1';

export function createInitialState(): LearningState {
  return {
    preferredLanguage: 'python',
    exploredTopics: [],
    completedChallenges: {},
    savedExperiments: [],
    recentActivity: [],
    streakCount: 0,
    totalOperationsRun: 0,
  };
}

export function loadLearningState(): LearningState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<LearningState>;
    return {
      preferredLanguage:
        parsed.preferredLanguage && ['python', 'javascript', 'c', 'cpp'].includes(parsed.preferredLanguage)
          ? parsed.preferredLanguage
          : 'python',
      exploredTopics: Array.isArray(parsed.exploredTopics) ? parsed.exploredTopics : [],
      completedChallenges:
        parsed.completedChallenges && typeof parsed.completedChallenges === 'object'
          ? parsed.completedChallenges
          : {},
      savedExperiments: Array.isArray(parsed.savedExperiments) ? parsed.savedExperiments : [],
      recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : [],
      streakCount: typeof parsed.streakCount === 'number' ? parsed.streakCount : 0,
      totalOperationsRun: typeof parsed.totalOperationsRun === 'number' ? parsed.totalOperationsRun : 0,
    };
  } catch {
    return createInitialState();
  }
}

export function saveLearningState(state: LearningState): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function addActivity(
  state: LearningState,
  item: Omit<ActivityItem, 'id' | 'timestamp'>,
): LearningState {
  const entry: ActivityItem = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
  };
  return {
    ...state,
    recentActivity: [entry, ...state.recentActivity].slice(0, 24),
  };
}

export function recordOperation(
  state: LearningState,
  topic: string,
  title: string,
  detail: string,
  kind: 'operation' | 'algorithm',
): LearningState {
  const explored = state.exploredTopics.includes(topic)
    ? state.exploredTopics
    : [...state.exploredTopics, topic];
  const updated = addActivity(
    {
      ...state,
      exploredTopics: explored,
      totalOperationsRun: state.totalOperationsRun + 1,
    },
    { kind, title, detail },
  );
  return updated;
}

export function saveExperimentRecord(
  state: LearningState,
  experiment: Omit<SavedExperiment, 'id' | 'savedAt'>,
): LearningState {
  const record: SavedExperiment = {
    ...experiment,
    id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    savedAt: new Date().toISOString(),
  };
  return addActivity(
    {
      ...state,
      savedExperiments: [record, ...state.savedExperiments].slice(0, 30),
    },
    {
      kind: 'save',
      title: `Saved ${record.title}`,
      detail: `${record.stepCount} steps recorded in Time-Travel history`,
    },
  );
}

export function setPreferredLanguage(state: LearningState, language: Language): LearningState {
  return { ...state, preferredLanguage: language };
}

export function recordChallengeAnswer(
  state: LearningState,
  challengeId: string,
  topic: string,
  selectedIndex: number,
  correct: boolean,
): LearningState {
  const explored = state.exploredTopics.includes(topic)
    ? state.exploredTopics
    : [...state.exploredTopics, topic];
  const prev = state.completedChallenges[challengeId];
  const nextStreak = correct ? (prev?.correct ? state.streakCount : state.streakCount + 1) : 0;
  return addActivity(
    {
      ...state,
      exploredTopics: explored,
      streakCount: nextStreak,
      completedChallenges: {
        ...state.completedChallenges,
        [challengeId]: {
          selectedIndex,
          correct,
          completedAt: new Date().toISOString(),
        },
      },
    },
    {
      kind: 'challenge',
      title: correct ? 'Solved practice challenge' : 'Attempted practice challenge',
      detail: `Topic: ${topic}`,
    },
  );
}

export function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const sec = Math.max(0, Math.floor(diff / 1000));
  if (sec < 60) return 'Just now';
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  const day = Math.floor(hr / 24);
  return `${day}d ago`;
}
