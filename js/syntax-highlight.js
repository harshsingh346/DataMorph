export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const KEYWORDS = {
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

const TYPES = {
  python: new Set(['int', 'str', 'list', 'bool', 'self', 'Node']),
  javascript: new Set(['Array', 'Math', 'Node', 'Map', 'Set']),
  c: new Set(['int', 'void', 'char', 'bool', 'Node', 'Stack', 'Queue', 'size_t']),
  cpp: new Set(['int', 'void', 'bool', 'Node', 'vector', 'deque', 'stack', 'queue', 'string', 'size_t']),
};

export function tokenizeLine(line, language) {
  const tokens = [];
  const kwSet = KEYWORDS[language] || KEYWORDS.javascript;
  const typeSet = TYPES[language] || TYPES.javascript;
  const isPython = language === 'python';

  let i = 0;
  while (i < line.length) {
    if (isPython && line[i] === '#') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }
    if (!isPython && line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }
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
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9.]/.test(line[j])) j++;
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }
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

export function highlightLineHtml(line, language) {
  const tokens = tokenizeLine(line, language);
  if (tokens.length === 0) return ' ';
  return tokens
    .map((t) => `<span class="tok-${t.type}">${escapeHtml(t.value)}</span>`)
    .join('');
}
