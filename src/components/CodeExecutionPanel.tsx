import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { CODE_LIBRARY } from '../core/codeLibrary';
import { tokenizeLine, type TokenType } from '../core/syntaxHighlight';
import {
  LANGUAGE_LABELS,
  type Language,
  type OperationKey,
  type VariableEntry,
} from '../core/types';

interface CodeExecutionPanelProps {
  operationKey: OperationKey;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeLine?: number;
  variables?: VariableEntry[];
  stepTitle?: string;
}

const LANGUAGES: Language[] = ['python', 'javascript', 'c', 'cpp'];

const TOKEN_CLASSES: Record<TokenType, string> = {
  keyword: 'text-sky-300 font-medium',
  type: 'text-amber-300',
  string: 'text-emerald-300',
  number: 'text-orange-300',
  comment: 'text-slate-500 italic',
  function: 'text-indigo-200',
  plain: 'text-slate-100',
};

export function CodeExecutionPanel({
  operationKey,
  language,
  onLanguageChange,
  activeLine,
  variables,
  stepTitle,
}: CodeExecutionPanelProps) {
  const [showPseudo, setShowPseudo] = useState(false);
  const entry = CODE_LIBRARY[operationKey];
  const lines = entry.code[language].split('\n');

  return (
    <section
      aria-label="Step-by-step code execution"
      className="h-full bg-slate-950 text-slate-100 rounded-xl border border-slate-800 overflow-hidden flex flex-col"
    >
      {/* Top toolbar: Language tabs + Pseudocode switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-800 bg-slate-900/70">
        <div
          role="tablist"
          aria-label="Programming language"
          className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-800/80"
        >
          {LANGUAGES.map((lang) => {
            const selected = !showPseudo && language === lang;
            return (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setShowPseudo(false);
                  onLanguageChange(lang);
                }}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${
                  selected
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {LANGUAGE_LABELS[lang]}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowPseudo((prev) => !prev)}
          className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${
            showPseudo
              ? 'bg-slate-700 text-white'
              : 'text-slate-400 hover:text-slate-100'
          }`}
        >
          {showPseudo ? 'Back to Code' : 'Pseudocode'}
        </button>
      </div>

      {/* Header metadata line (unboxed typography) */}
      <div className="px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between gap-3 text-xs text-slate-400">
        <span className="font-medium text-slate-200 truncate">{entry.title}</span>
        {activeLine && !showPseudo ? (
          <span className="font-mono tabular-nums text-sky-300 whitespace-nowrap shrink-0">
            Line {activeLine}
          </span>
        ) : (
          <span className="font-mono tabular-nums whitespace-nowrap shrink-0">
            {showPseudo ? 'Algorithm outline' : LANGUAGE_LABELS[language]}
          </span>
        )}
      </div>

      {/* Code viewport */}
      <div className="code-scroll overflow-x-auto py-3 font-mono text-[13px] leading-6 flex-1 min-h-[210px]">
        {showPseudo ? (
          <pre className="px-4 text-slate-200 whitespace-pre-wrap">{entry.pseudocode}</pre>
        ) : (
          <div role="region" aria-label={`${LANGUAGE_LABELS[language]} source code`}>
            {lines.map((lineText, idx) => {
              const lineNum = idx + 1;
              const isActive = activeLine === lineNum;
              const tokens = tokenizeLine(lineText, language);
              return (
                <div
                  key={`${language}-${lineNum}`}
                  data-line={lineNum}
                  data-active={isActive ? 'true' : 'false'}
                  className={`flex items-start px-3 transition-colors duration-150 ${
                    isActive
                      ? 'bg-sky-500/20 text-white'
                      : 'hover:bg-slate-800/40'
                  }`}
                >
                  <span className="w-4 shrink-0 pt-1 text-sky-400" aria-hidden="true">
                    {isActive ? <ChevronRight className="w-3.5 h-3.5" /> : null}
                  </span>
                  <span
                    className={`w-7 pr-3 text-right select-none tabular-nums shrink-0 ${
                      isActive ? 'text-sky-300 font-semibold' : 'text-slate-600'
                    }`}
                  >
                    {lineNum}
                  </span>
                  <code className="whitespace-pre flex-1">
                    {tokens.length === 0 ? ' ' : tokens.map((tok, ti) => (
                      <span key={ti} className={TOKEN_CLASSES[tok.type]}>
                        {tok.value}
                      </span>
                    ))}
                  </code>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Live Variables Watch */}
      {variables && variables.length > 0 && (
        <div className="px-4 py-3 border-t border-slate-800 bg-slate-950/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-slate-400">
              Current variables
            </span>
            {stepTitle && (
              <span className="text-xs text-slate-500 truncate max-w-[180px]">
                {stepTitle}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs tabular-nums">
            {variables.map((v) => (
              <div key={v.name} className="flex items-baseline gap-1.5">
                <span className="text-slate-400">{v.name} =</span>
                <span className="text-emerald-300 font-medium">{v.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quiet complexity summary */}
      <div className="px-4 py-2.5 border-t border-slate-800 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 font-mono tabular-nums">
        <span>Best {entry.complexity.best}</span>
        <span aria-hidden="true" className="text-slate-600">·</span>
        <span>Avg {entry.complexity.average}</span>
        <span aria-hidden="true" className="text-slate-600">·</span>
        <span>Worst {entry.complexity.worst}</span>
        <span aria-hidden="true" className="text-slate-600">·</span>
        <span>Space {entry.complexity.space}</span>
      </div>
    </section>
  );
}
