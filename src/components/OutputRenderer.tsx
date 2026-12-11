import React from 'react';
import { Check, X } from 'lucide-react';
import type { GeometryDiagram, SimulationOutput } from '../types/lab';

const GeometryFigure: React.FC<{ diagram: GeometryDiagram }> = ({ diagram }) => {
  if (diagram.kind === 'rectangle') {
    const ratio =
      diagram.secondaryValue && diagram.primaryValue > 0
        ? Math.max(0.35, Math.min(2.4, diagram.primaryValue / diagram.secondaryValue))
        : 1.5;
    const width = ratio >= 1 ? 190 : Math.round(118 * ratio);
    const height = ratio >= 1 ? Math.round(190 / ratio) : 118;
    const x = Math.round((300 - width) / 2);
    const y = Math.round((170 - height) / 2);

    return (
      <div className="rounded-md border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
        <div className="mb-2 text-xs font-medium text-[#bdb5a6]">Scaled Geometry Diagram</div>
        <svg viewBox="0 0 300 170" className="mx-auto h-40 w-full max-w-xs" role="img" aria-label={`Rectangle diagram: ${diagram.primaryLabel}, ${diagram.secondaryLabel}`}>
          <rect
            x={x}
            y={y}
            width={width}
            height={height}
            fill="#ff5138"
            fillOpacity="0.14"
            stroke="#ff5138"
            strokeWidth="2"
          />
          <text x="150" y={y - 8} textAnchor="middle" fill="#f5f0e5" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            {diagram.primaryLabel}
          </text>
          <text
            x={x + width + 10}
            y={y + height / 2 + 4}
            textAnchor="start"
            fill="#f5f0e5"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            {diagram.secondaryLabel}
          </text>
          <text x="150" y={y + height / 2 + 4} textAnchor="middle" fill="#f5f0e5" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            {diagram.areaLabel}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
      <div className="mb-2 text-xs font-medium text-[#bdb5a6]">Geometry Diagram</div>
      <svg viewBox="0 0 300 170" className="mx-auto h-40 w-full max-w-xs" role="img" aria-label={`Circle diagram with ${diagram.primaryLabel}`}>
        <circle cx="150" cy="85" r="58" fill="#ff5138" fillOpacity="0.14" stroke="#ff5138" strokeWidth="2" />
        <circle cx="150" cy="85" r="3" fill="#f5f0e5" />
        <line x1="150" y1="85" x2="208" y2="85" stroke="#f5f0e5" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="179" y="78" textAnchor="middle" fill="#f5f0e5" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          {diagram.primaryLabel}
        </text>
        <text x="150" y="160" textAnchor="middle" fill="#bdb5a6" fontSize="11" fontFamily="IBM Plex Mono, monospace">
          {diagram.areaLabel}
        </text>
      </svg>
    </div>
  );
};

export const OutputRenderer: React.FC<{ output: SimulationOutput }> = ({ output }) => {
  return (
    <div className="space-y-5">
      {/* Primary result header */}
      <div className="rounded-md border border-[#f5f0e5]/14 bg-[#0d1013] p-4">
        <div className="text-xs font-medium text-[#ff5138]">Computed Result</div>
        <div className="mt-1 font-display text-xl font-bold text-[#f5f0e5] tabular-nums">
          {output.headline}
        </div>
        <p className="mt-1 text-sm text-[#cfc8ba]">{output.summary}</p>
      </div>

      {/* Scaled geometry diagram */}
      {output.diagram && <GeometryFigure diagram={output.diagram} />}

      {/* Equations */}
      {output.equations && output.equations.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {output.equations.map((eq) => (
            <div
              key={eq.label}
              className={`rounded-md border p-3.5 ${
                eq.highlight
                  ? 'border-[#ff5138]/45 bg-[#ff5138]/8'
                  : 'border-[#f5f0e5]/12 bg-[#0d1013]'
              }`}
            >
              <div className="text-xs text-[#bdb5a6]">{eq.label}</div>
              <div className="mt-1.5 font-mono text-xs text-[#cfc8ba]">{eq.expression}</div>
              <div className="mt-1 font-mono text-base font-semibold tabular-nums text-[#f5f0e5]">
                = {eq.result}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Nested decision branch path (e.g., Leap Year without logical operators) */}
      {output.decisionPath && output.decisionPath.length > 0 && (
        <div className="rounded-md border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
          <div className="mb-3 text-xs font-medium text-[#bdb5a6]">
            Nested Conditional Branch Trace
          </div>
          <ol className="space-y-2.5">
            {output.decisionPath.map((node, idx) => (
              <li
                key={`${node.condition}-${idx}`}
                className="flex items-start gap-3 rounded-md border border-[#f5f0e5]/10 bg-[#13181e] p-3"
                style={{ marginLeft: `${idx * 14}px` }}
              >
                <span
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    node.outcome === 'true'
                      ? 'bg-[#5ad09c]/18 text-[#5ad09c]'
                      : 'bg-[#ff5138]/18 text-[#ff5138]'
                  }`}
                  aria-label={node.outcome === 'true' ? 'Condition true' : 'Condition false'}
                >
                  {node.outcome === 'true' ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#f5f0e5]">
                    <span>if ({node.condition})</span>
                    <span
                      className={
                        node.outcome === 'true' ? 'text-[#5ad09c]' : 'text-[#ff5138]'
                      }
                    >
                      → {node.outcome === 'true' ? 'True' : 'False'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#bdb5a6]">{node.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Palindrome mirrored character pairs */}
      {output.palindromeVisual && (
        <div className="rounded-md border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
          <div className="mb-3 text-xs font-medium text-[#bdb5a6]">
            Two-Pointer Character Comparison
          </div>
          <div className="flex flex-wrap gap-2">
            {output.palindromeVisual.pairs.map((pair) => (
              <div
                key={`${pair.leftIndex}-${pair.rightIndex}`}
                className={`rounded-md border px-3 py-2 font-mono text-xs ${
                  pair.matched
                    ? 'border-[#5ad09c]/45 bg-[#5ad09c]/10 text-[#f5f0e5]'
                    : 'border-[#ff5138]/60 bg-[#ff5138]/12 text-[#f5f0e5]'
                }`}
              >
                <div className="text-[10px] text-[#bdb5a6]">
                  [{pair.leftIndex}] vs [{pair.rightIndex}]
                </div>
                <div className="mt-0.5 font-semibold">
                  &apos;{pair.leftChar}&apos; {pair.matched ? '==' : '!='} &apos;{pair.rightChar}&apos;
                </div>
                <div
                  className={`mt-0.5 text-[10px] ${
                    pair.matched ? 'text-[#5ad09c]' : 'text-[#ff5138]'
                  }`}
                >
                  {pair.matched ? 'Match' : 'Mismatch'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Parity split buckets */}
      {output.paritySplit && (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
            <div className="text-xs font-medium text-[#5ad09c]">
              Even Numbers ({output.paritySplit.even.length})
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-xs tabular-nums">
              {output.paritySplit.even.length === 0 ? (
                <span className="text-[#8f887b]">None</span>
              ) : (
                output.paritySplit.even.map((n, idx) => (
                  <span
                    key={`e-${idx}`}
                    className="rounded border border-[#5ad09c]/35 bg-[#5ad09c]/10 px-2.5 py-1 text-[#f5f0e5]"
                  >
                    {n}
                  </span>
                ))
              )}
            </div>
          </div>
          <div className="rounded-md border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
            <div className="text-xs font-medium text-[#ff5138]">
              Odd Numbers ({output.paritySplit.odd.length})
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-xs tabular-nums">
              {output.paritySplit.odd.length === 0 ? (
                <span className="text-[#8f887b]">None</span>
              ) : (
                output.paritySplit.odd.map((n, idx) => (
                  <span
                    key={`o-${idx}`}
                    className="rounded border border-[#ff5138]/40 bg-[#ff5138]/10 px-2.5 py-1 text-[#f5f0e5]"
                  >
                    {n}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sequence strip (Fibonacci, sorted unique list) */}
      {output.sequenceStrip && (
        <div className="rounded-md border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
          <div className="mb-2.5 text-xs font-medium text-[#bdb5a6]">
            {output.sequenceStrip.label}
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-xs tabular-nums">
            {output.sequenceStrip.values.map((val, idx) => (
              <span
                key={`${val}-${idx}`}
                className="rounded border border-[#f5f0e5]/14 bg-[#13181e] px-2.5 py-1 text-[#f5f0e5]"
              >
                {val}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Frequency distribution bars */}
      {output.frequencyBars && output.frequencyBars.length > 0 && (
        <div className="rounded-md border border-[#f5f0e5]/12 bg-[#0d1013] p-4">
          <div className="mb-3 text-xs font-medium text-[#bdb5a6]">
            Top Word Frequency Distribution
          </div>
          <div className="space-y-2.5">
            {output.frequencyBars.map((item) => {
              const maxCount = output.frequencyBars![0].count || 1;
              const widthPct = Math.max(8, Math.round((item.count / maxCount) * 100));
              return (
                <div key={item.word} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <span className="col-span-4 truncate font-mono text-[#f5f0e5] sm:col-span-3">
                    {item.word}
                  </span>
                  <div className="col-span-5 h-2 overflow-hidden rounded-full bg-[#192027] sm:col-span-7">
                    <div
                      className="h-full rounded-full bg-[#ff5138]"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <span className="col-span-3 text-right font-mono tabular-nums text-[#bdb5a6] sm:col-span-2">
                    {item.count} ({item.percentage}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Structured trace & breakdown tables */}
      {output.tables &&
        output.tables.map((table, tIdx) => (
          <div
            key={`${table.caption ?? 'table'}-${tIdx}`}
            className="overflow-hidden rounded-md border border-[#f5f0e5]/12 bg-[#0d1013]"
          >
            {table.caption && (
              <div className="border-b border-[#f5f0e5]/10 px-4 py-2.5 text-xs font-medium text-[#bdb5a6]">
                {table.caption}
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#f5f0e5]/10 bg-[#13181e] text-[#bdb5a6]">
                    {table.columns.map((col, cIdx) => (
                      <th
                        key={col}
                        scope="col"
                        className={`px-4 py-2.5 font-medium ${
                          table.alignRightColumns?.includes(cIdx) ? 'text-right' : 'text-left'
                        }`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f5f0e5]/8 font-mono tabular-nums">
                  {table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#14191f]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-2 text-[#f5f0e5] ${
                            table.alignRightColumns?.includes(cIdx) ? 'text-right' : 'text-left'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
    </div>
  );
};
