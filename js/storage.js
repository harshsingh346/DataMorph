export const STORAGE_KEY = 'datamorph_learning_state_v1';

export function createInitialState() {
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

const CANONICAL_TOPICS = new Set(['stack', 'queue', 'linked-list', 'bst', 'sorting', 'searching', 'graph']);

function normalizeTopic(topic) {
  if (topic === 'bubble' || topic === 'selection' || topic === 'insertion') return 'sorting';
  if (topic === 'binary-search' || topic === 'linear-search') return 'searching';
  if (topic === 'dfs' || topic === 'bfs' || topic === 'dijkstra' || topic === 'prim' || topic === 'floyd-warshall') return 'graph';
  return CANONICAL_TOPICS.has(topic) ? topic : null;
}

export function loadLearningState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createInitialState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return createInitialState();
    const validLangs = ['python', 'javascript', 'c', 'cpp'];
    const normalizedTopics = Array.isArray(parsed.exploredTopics)
      ? Array.from(new Set(parsed.exploredTopics.map(normalizeTopic).filter(Boolean)))
      : [];
    return {
      preferredLanguage: validLangs.includes(parsed.preferredLanguage) ? parsed.preferredLanguage : 'python',
      exploredTopics: normalizedTopics,
      completedChallenges: parsed.completedChallenges && typeof parsed.completedChallenges === 'object' ? parsed.completedChallenges : {},
      savedExperiments: Array.isArray(parsed.savedExperiments) ? parsed.savedExperiments : [],
      recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : [],
      streakCount: typeof parsed.streakCount === 'number' && Number.isFinite(parsed.streakCount) ? parsed.streakCount : 0,
      totalOperationsRun: typeof parsed.totalOperationsRun === 'number' && Number.isFinite(parsed.totalOperationsRun) ? parsed.totalOperationsRun : 0,
    };
  } catch {
    return createInitialState();
  }
}

export function saveLearningState(state) {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function addActivity(state, item) {
  const entry = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
  };
  return {
    ...state,
    recentActivity: [entry, ...state.recentActivity].slice(0, 24),
  };
}

export function recordOperation(state, topic, title, detail, kind) {
  const canonical = normalizeTopic(topic);
  const explored = canonical && !state.exploredTopics.includes(canonical)
    ? [...state.exploredTopics, canonical]
    : state.exploredTopics;
  return addActivity(
    {
      ...state,
      exploredTopics: explored,
      totalOperationsRun: state.totalOperationsRun + 1,
    },
    { kind, title, detail },
  );
}

export function saveExperimentRecord(state, experiment) {
  const record = {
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

export function recordChallengeAnswer(state, challengeId, topic, selectedIndex, correct) {
  const canonical = normalizeTopic(topic);
  const explored = canonical && !state.exploredTopics.includes(canonical)
    ? [...state.exploredTopics, canonical]
    : state.exploredTopics;
  const prev = state.completedChallenges[challengeId];
  const nextStreak = correct ? (prev && prev.correct ? state.streakCount : state.streakCount + 1) : 0;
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

export function formatRelativeTime(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const sec = Math.max(0, Math.floor(diff / 1000));
  if (sec < 60) return 'Just now';
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  return `${Math.floor(hr / 24)}d ago`;
}
