import { useState } from 'react';
import { ComplexityChart } from '../components/ComplexityChart';
import { ALL_CODE_KEYS, CODE_LIBRARY } from '../core/codeLibrary';
import { tokenizeLine, type TokenType } from '../core/syntaxHighlight';
import { LANGUAGE_LABELS, type Language, type OperationKey } from '../core/types';

interface CodeLabPageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const TOKEN_CLASSES: Record<TokenType, string> = {
  keyword: 'text-sky-300 font-medium',
  type: 'text-amber-300',
  string: 'text-emerald-300',
  number: 'text-orange-300',
  comment: 'text-slate-500 italic',
  function: 'text-indigo-200',
  plain: 'text-slate-100',
};

const GROUPS: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'stack', label: 'Stack' },
  { id: 'queue', label: 'Queue' },
  { id: 'linked-list', label: 'Linked List' },
  { id: 'bst', label: 'BST' },
  { id: 'sorting', label: 'Sorting' },
  { id: 'searching', label: 'Searching' },
];

export function CodeLabPage({ language, onLanguageChange }: CodeLabPageProps) {
  const [groupFilter, setGroupFilter] = useState('all');
  const [selectedKey, setSelectedKey] = useState<OperationKey>('stack-push');
  const [compareLang, setCompareLang] = useState<Language>('cpp');

  const filteredKeys = ALL_CODE_KEYS.filter(
    (k) => groupFilter === 'all' || CODE_LIBRARY[k].group === groupFilter,
  );
  const entry = CODE_LIBRARY[selectedKey];
  const primaryLang = language;
  const secondaryLang = compareLang === primaryLang ? (primaryLang === 'python' ? 'cpp' : 'python') : compareLang;

  const renderCodeBlock = (lang: Language) => {
    const lines = entry.code[lang].split('\n');
    return (
      <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col">
        <div className="px-4 py-2.5 border-b border-slate-800 bg-slate-900/70 flex items-center justify-between text-xs">
          <span className="font-semibold text-white">{LANGUAGE_LABELS[lang]}</span>
          <span className="font-mono text-slate-400 tabular-nums">{lines.length} lines</span>
        </div>
        <div className="code-scroll overflow-x-auto py-3 pr-4 font-mono text-[12px] leading-6 flex-1">
          {lines.map((lineText, idx) => (
            <div key={idx} className="flex pl-3 pr-4 hover:bg-slate-800/40">
              <span className="w-7 pr-3 text-right text-slate-600 select-none tabular-nums shrink-0">
                {idx + 1}
              </span>
              <code className="whitespace-pre">
                {tokenizeLine(lineText, lang).map((tok, ti) => (
                  <span key={ti} className={TOKEN_CLASSES[tok.type]}>
                    {tok.value}
                  </span>
                ))}
              </code>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
          Code & Complexity Lab
        </h1>
        <p className="text-sm sm:text-base text-slate-400">
          Compare idiomatic implementations side by side across Python, JavaScript, C, and C++, and explore Big-O scaling.
        </p>
      </div>

      {/* Interactive side-by-side code comparison */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg">
            {GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setGroupFilter(g.id);
                  const first = ALL_CODE_KEYS.find(
                    (k) => g.id === 'all' || CODE_LIBRARY[k].group === g.id,
                  );
                  if (first) setSelectedKey(first);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer transition-colors ${
                  groupFilter === g.id
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="flex items-center gap-2 text-slate-300 font-medium">
              Primary
              <select
                value={primaryLang}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-100 font-medium cursor-pointer"
              >
                {(['python', 'javascript', 'c', 'cpp'] as Language[]).map((l) => (
                  <option key={l} value={l}>{LANGUAGE_LABELS[l]}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-slate-300 font-medium">
              Compare with
              <select
                value={secondaryLang}
                onChange={(e) => setCompareLang(e.target.value as Language)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-100 font-medium cursor-pointer"
              >
                {(['python', 'javascript', 'c', 'cpp'] as Language[]).map((l) => (
                  <option key={l} value={l}>{LANGUAGE_LABELS[l]}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Operation list */}
          <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-xl divide-y divide-slate-800 max-h-[460px] overflow-y-auto">
            {filteredKeys.map((key) => {
              const item = CODE_LIBRARY[key];
              const isSelected = key === selectedKey;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedKey(key)}
                  className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-sky-500/15 text-sky-300'
                      : 'hover:bg-slate-800/70 text-slate-200'
                  }`}
                >
                  <div className="text-sm font-semibold">{item.title}</div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5 tabular-nums">
                    Avg {item.complexity.average} · Space {item.complexity.space}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Side-by-side panels */}
          <div className="lg:col-span-9 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-slate-50">{entry.title}</h2>
                <p className="text-sm text-slate-400">{entry.shortDesc}</p>
              </div>
              <div className="text-xs font-mono text-slate-300 tabular-nums">
                Best {entry.complexity.best} · Avg {entry.complexity.average} · Worst {entry.complexity.worst} · Space {entry.complexity.space}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {renderCodeBlock(primaryLang)}
              {renderCodeBlock(secondaryLang)}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-2">
              <div className="text-xs font-semibold text-slate-200">Pseudocode & Complexity Note</div>
              <pre className="font-mono text-xs text-slate-300 leading-6 whitespace-pre-wrap">
                {entry.pseudocode}
              </pre>
              <p className="text-sm text-slate-400 pt-2 border-t border-slate-800">
                {entry.complexity.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Big-O SVG Growth Chart */}
      <ComplexityChart />

      {/* Full Complexity Reference Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-50">Time & Space Complexity Reference</h2>
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-semibold text-slate-400">
                <th className="py-3 px-4">Operation / Algorithm</th>
                <th className="py-3 px-4">Best</th>
                <th className="py-3 px-4">Average</th>
                <th className="py-3 px-4">Worst</th>
                <th className="py-3 px-4">Space</th>
                <th className="py-3 px-4">Key Property</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {ALL_CODE_KEYS.map((key) => {
                const item = CODE_LIBRARY[key];
                return (
                  <tr key={key} className="hover:bg-slate-800/50">
                    <td className="py-3 px-4 font-medium text-slate-100">{item.title}</td>
                    <td className="py-3 px-4 font-mono text-xs text-emerald-400 tabular-nums">{item.complexity.best}</td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-200 tabular-nums">{item.complexity.average}</td>
                    <td className="py-3 px-4 font-mono text-xs text-rose-400 tabular-nums">{item.complexity.worst}</td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-200 tabular-nums">{item.complexity.space}</td>
                    <td className="py-3 px-4 text-xs text-slate-400">{item.complexity.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
