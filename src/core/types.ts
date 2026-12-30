export type RouteId =
  | 'dashboard'
  | 'explorer'
  | 'algorithms'
  | 'codelab'
  | 'practice'
  | 'history';

export type Language = 'python' | 'javascript' | 'c' | 'cpp';

export type StructureType = 'stack' | 'queue' | 'linked-list' | 'bst';

export type AlgorithmType =
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'linear-search'
  | 'binary-search';

export type OperationKey =
  | 'stack-push'
  | 'stack-pop'
  | 'stack-peek'
  | 'queue-enqueue'
  | 'queue-dequeue'
  | 'queue-peek'
  | 'll-insert-head'
  | 'll-insert-tail'
  | 'll-insert-at'
  | 'll-delete'
  | 'll-search'
  | 'll-traverse'
  | 'bst-insert'
  | 'bst-search'
  | 'bst-delete'
  | 'bst-inorder'
  | 'bst-preorder'
  | 'bst-postorder'
  | 'sort-bubble'
  | 'sort-selection'
  | 'sort-insertion'
  | 'search-linear'
  | 'search-binary';

export type StepTag =
  | 'START'
  | 'COMPARE'
  | 'SWAP'
  | 'INSERT'
  | 'DELETE'
  | 'POINTER'
  | 'FOUND'
  | 'MISS'
  | 'VISIT'
  | 'SORTED'
  | 'DONE';

export interface BSTNodeData {
  value: number;
  left: BSTNodeData | null;
  right: BSTNodeData | null;
}

export interface ArraySnapshot {
  kind: 'array';
  items: number[];
  activeIndices?: number[];
  compareIndices?: number[];
  swapIndices?: number[];
  sortedIndices?: number[];
  foundIndex?: number | null;
  searchRange?: [number, number] | null;
  midIndex?: number | null;
  pivotValue?: number | null;
}

export interface StackSnapshot {
  kind: 'stack';
  items: number[];
  highlightIndex?: number | null;
  actionIndex?: number | null;
  peekedValue?: number | null;
}

export interface QueueSnapshot {
  kind: 'queue';
  items: number[];
  highlightIndex?: number | null;
  actionIndex?: number | null;
  peekedValue?: number | null;
}

export interface LinkedListSnapshot {
  kind: 'linked-list';
  items: number[];
  currentIndex?: number | null;
  prevIndex?: number | null;
  highlightIndex?: number | null;
  foundIndex?: number | null;
  visitedIndices?: number[];
  newValue?: number | null;
  edgeHighlight?: [number, number] | null;
}

export interface BSTSnapshot {
  kind: 'bst';
  root: BSTNodeData | null;
  activeValue?: number | null;
  visitedValues?: number[];
  foundValue?: number | null;
  deletedValue?: number | null;
  insertedValue?: number | null;
  pathValues?: number[];
  traversalOutput?: number[];
}

export type VisualSnapshot =
  | ArraySnapshot
  | StackSnapshot
  | QueueSnapshot
  | LinkedListSnapshot
  | BSTSnapshot;

export interface VariableEntry {
  name: string;
  value: string;
}

export interface ExecutionStep {
  id: number;
  tag: StepTag;
  title: string;
  explanation: string;
  snapshot: VisualSnapshot;
  lines: Record<Language, number>;
  variables: VariableEntry[];
  comparisons?: number;
  swaps?: number;
}

export interface OperationTrace {
  operationKey: OperationKey;
  label: string;
  summary: string;
  steps: ExecutionStep[];
  output?: string;
  error?: string;
}

export interface ComplexityInfo {
  best: string;
  average: string;
  worst: string;
  space: string;
  stable?: string;
  note: string;
}

export interface CodeEntry {
  key: OperationKey;
  group: 'stack' | 'queue' | 'linked-list' | 'bst' | 'sorting' | 'searching';
  title: string;
  shortDesc: string;
  complexity: ComplexityInfo;
  pseudocode: string;
  code: Record<Language, string>;
}

export interface SavedExperiment {
  id: string;
  savedAt: string;
  category: 'structure' | 'algorithm';
  topic: StructureType | AlgorithmType;
  operationKey: OperationKey;
  title: string;
  summary: string;
  stepCount: number;
  language: Language;
  initialInput: string;
  targetValue?: number;
  trace: OperationTrace;
}

export interface ActivityItem {
  id: string;
  timestamp: string;
  kind: 'operation' | 'algorithm' | 'challenge' | 'save';
  title: string;
  detail: string;
}

export interface Challenge {
  id: string;
  topic: StructureType | AlgorithmType | 'complexity';
  topicLabel: string;
  difficulty: 'Beginner' | 'Intermediate';
  prompt: string;
  snippetLanguage?: Language;
  snippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LearningState {
  preferredLanguage: Language;
  exploredTopics: string[];
  completedChallenges: Record<string, { selectedIndex: number; correct: boolean; completedAt: string }>;
  savedExperiments: SavedExperiment[];
  recentActivity: ActivityItem[];
  streakCount: number;
  totalOperationsRun: number;
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  python: 'Python',
  javascript: 'JavaScript',
  c: 'C',
  cpp: 'C++',
};

export const STRUCTURE_LABELS: Record<StructureType, string> = {
  stack: 'Stack',
  queue: 'Queue',
  'linked-list': 'Linked List',
  bst: 'Binary Search Tree',
};

export const ALGORITHM_LABELS: Record<AlgorithmType, string> = {
  bubble: 'Bubble Sort',
  selection: 'Selection Sort',
  insertion: 'Insertion Sort',
  'linear-search': 'Linear Search',
  'binary-search': 'Binary Search',
};
