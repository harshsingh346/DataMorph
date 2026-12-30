import { useState } from 'react';

interface CurveSpec {
  label: string;
  color: string;
  fn: (n: number) => number;
}

const CURVES: CurveSpec[] = [
  { label: 'O(1)', color: '#34d399', fn: () => 1 },
  { label: 'O(log n)', color: '#38bdf8', fn: (n) => Math.max(1, Math.log2(n)) },
  { label: 'O(n)', color: '#cbd5e1', fn: (n) => n },
  { label: 'O(n log n)', color: '#fbbf24', fn: (n) => n * Math.max(1, Math.log2(n)) },
  { label: 'O(n²)', color: '#f87171', fn: (n) => n * n },
];

export function ComplexityChart() {
  const [sampleN, setSampleN] = useState(16);

  const width = 640;
  const height = 270;
  const padL = 48;
  const padR = 24;
  const padT = 20;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxN = 32;
  const maxOps = 1024; // 32^2

  const xScale = (n: number) => padL + (n / maxN) * plotW;
  const yScale = (ops: number) => padT + plotH - (Math.min(ops, maxOps) / maxOps) * plotH;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">Big-O Growth Comparison</h3>
          <p className="text-sm text-slate-400">
            Estimated operations as input size n scales up to 32 elements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="bigo-n-slider" className="text-xs font-medium text-slate-200 whitespace-nowrap font-mono tabular-nums">
            Input size n = {sampleN}
          </label>
          <input
            id="bigo-n-slider"
            type="range"
            min={2}
            max={32}
            value={sampleN}
            onChange={(e) => setSampleN(Number(e.target.value))}
            className="w-32 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
          />
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block"
        role="img"
        aria-label="Time complexity growth curves from O(1) to O(n squared)"
      >
        {/* Horizontal gridlines */}
        {[0, 256, 512, 768, 1024].map((tick) => (
          <g key={tick}>
            <line
              x1={padL}
              y1={yScale(tick)}
              x2={width - padR}
              y2={yScale(tick)}
              stroke="#1e293b"
              strokeWidth={1}
            />
            <text
              x={padL - 8}
              y={yScale(tick)}
              textAnchor="end"
              dominantBaseline="central"
              fontSize="10"
              fill="#94a3b8"
              fontFamily="IBM Plex Mono, monospace"
            >
              {tick}
            </text>
          </g>
        ))}

        {/* Vertical axis labels */}
        {[0, 8, 16, 24, 32].map((nTick) => (
          <text
            key={nTick}
            x={xScale(nTick)}
            y={height - 14}
            textAnchor="middle"
            fontSize="10"
            fill="#94a3b8"
            fontFamily="IBM Plex Mono, monospace"
          >
            {nTick}
          </text>
        ))}

        {/* Sample n marker line */}
        <line
          x1={xScale(sampleN)}
          y1={padT}
          x2={xScale(sampleN)}
          y2={padT + plotH}
          stroke="#38bdf8"
          strokeDasharray="4 4"
          strokeWidth={1.5}
        />

        {/* Curves */}
        {CURVES.map((curve) => {
          const pts: string[] = [];
          for (let n = 1; n <= maxN; n++) {
            pts.push(`${xScale(n).toFixed(1)},${yScale(curve.fn(n)).toFixed(1)}`);
          }
          return (
            <g key={curve.label}>
              <polyline
                fill="none"
                stroke={curve.color}
                strokeWidth={2.25}
                points={pts.join(' ')}
              />
              <circle
                cx={xScale(sampleN)}
                cy={yScale(curve.fn(sampleN))}
                r={4}
                fill={curve.color}
                stroke="#0f172a"
                strokeWidth={1.5}
              />
            </g>
          );
        })}
      </svg>

      {/* Readout strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3 border-t border-slate-800">
        {CURVES.map((curve) => (
          <div key={curve.label} className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: curve.color }}
                aria-hidden="true"
              />
              <span className="font-mono">{curve.label}</span>
            </div>
            <div className="font-mono text-sm font-semibold text-slate-100 tabular-nums pl-4">
              {Math.round(curve.fn(sampleN)).toLocaleString()} ops
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
