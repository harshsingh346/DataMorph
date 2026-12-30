import type { Language } from './types';

export type TokenType =
  | 'keyword'
  | 'type'
  | 'string'
  | 'number'
  | 'comment'
  | 'function'
  | 'plain';

export interface CodeToken {
  type: TokenType;
  value: string;
}

const KEYWORDS: Record<Language, Set<string>> = {
  python: new Set([
    'def', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'not',
    'and', 'or', 'is', 'None', 'True', 'False', 'class', 'break', 'continue', 'pass',
  ]),
  javascript: new Set([
    'function', 'const', 'let', 'var', 'return', 'if', 'else', 'while',
    'for', 'of', 'in', 'null', 'undefined', 'true', 'false', 'class', 'new',
    'break', 'continue', 'this',
  ]),
  c: new Set([
    'if', 'else', 'while', 'for', 'return', 'break', 'continue', 'struct',
    'sizeof', 'NULL', 'typedef', 'free', 'malloc',
  ]),
  cpp: new Set([
    'if', 'else', 'while', 'for', 'return', 'break', 'continue', 'struct',
    'class', 'nullptr', 'true', 'false', 'new', 'delete', 'auto', 'const',
    'using', 'namespace', 'std', 'public',
  ]),
};

const TYPES: Record<Language, Set<string>> = {
  python: new Set(['int', 'str', 'list', 'bool', 'self', 'Node']),
  javascript: new Set(['Array', 'Math', 'Node', 'Map', 'Set']),
  c: new Set(['int', 'void', 'char', 'bool', 'Node', 'Stack', 'Queue', 'size_t']),
  cpp: new Set([
    'int', 'void', 'bool', 'Node', 'vector', 'stack', 'queue', 'string', 'size_t',
  ]),
};

/**
 * Deterministic, safe tokenizer for Python, JavaScript, C, and C++.
 * Never produces raw HTML; renders directly via React spans.
 */
export function tokenizeLine(line: string, language: Language): CodeToken[] {
  const tokens: CodeToken[] = [];
  const kwSet = KEYWORDS[language];
  const typeSet = TYPES[language];
  const isPython = language === 'python';

  let i = 0;
  while (i < line.length) {
    // Comments
    if (isPython && line[i] === '#') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }
    if (!isPython && line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // Strings
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length && line[j] !== quote) {
        if (line[j] === '\\') j++;
        j++;
      }
      tokens.push({ type: 'string', value: line.slice(i, Math.min(j + 1, line.length)) });
      i = j + 1;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9.]/.test(line[j])) j++;
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / keywords
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (kwSet.has(word)) {
        tokens.push({ type: 'keyword', value: word });
      } else if (typeSet.has(word)) {
        tokens.push({ type: 'type', value: word });
      } else if (line[j] === '(') {
        tokens.push({ type: 'function', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      i = j;
      continue;
    }

    // Accumulate punctuation/whitespace as plain
    let j = i + 1;
    while (
      j < line.length &&
      !/[A-Za-z0-9_"']/.test(line[j]) &&
      !(isPython && line[j] === '#') &&
      !(!isPython && line[j] === '/' && line[j + 1] === '/')
    ) {
      j++;
    }
    tokens.push({ type: 'plain', value: line.slice(i, j) });
    i = j;
  }

  return tokens;
}
