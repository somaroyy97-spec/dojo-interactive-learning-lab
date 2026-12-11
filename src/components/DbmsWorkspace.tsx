import React, { useEffect, useState } from 'react';
import { AlertCircle, ChevronDown, ChevronUp, Database, Play, RotateCcw } from 'lucide-react';
import type { DbmsProgramDef } from '../types/lab';
import { DBMS_SCHEMA_SUMMARY } from '../labs/dbmsSeed';
import { sqlRunner, type SqlExecOutcome } from '../labs/sqlRunner';

interface DbmsWorkspaceProps {
  program: DbmsProgramDef;
  onSuccessfulRun: () => void;
}

export const DbmsWorkspace: React.FC<DbmsWorkspaceProps> = ({ program, onSuccessfulRun }) => {
  const [sql, setSql] = useState(program.defaultSql);
  const [isRunning, setIsRunning] = useState(false);
  const [outcome, setOutcome] = useState<SqlExecOutcome | null>(null);
  const [showSchema, setShowSchema] = useState(true);
  const [dbResetNotice, setDbResetNotice] = useState<string | null>(null);
  const [confirmResetDb, setConfirmResetDb] = useState(false);

  useEffect(() => {
    setSql(program.defaultSql);
    setOutcome(null);
    setDbResetNotice(null);
    setConfirmResetDb(false);
  }, [program.id, program.defaultSql]);

  const handleRunSql = async () => {
    setIsRunning(true);
    setDbResetNotice(null);
    setConfirmResetDb(false);
    const result = await sqlRunner.execute(sql);
    setOutcome(result);
    setIsRunning(false);
    if (result.ok) {
      onSuccessfulRun();
    }
  };

  const handleResetQuery = () => {
    setSql(program.defaultSql);
    setOutcome(null);
    setDbResetNotice(null);
  };

  const handleResetDatabase = async () => {
    setIsRunning(true);
    setConfirmResetDb(false);
    const res = await sqlRunner.reset();
    setIsRunning(false);
    if (res.ok) {
      setDbResetNotice('Seed database restored to its original 5 departments and 14 student rows.');
      setOutcome(null);
    } else {
      setOutcome(res);
    }
  };

  return (
    <div className="space-y-5">
      {/* Task prompt & editable SQL box */}
      <div className="rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="sql-editor" className="text-xs font-medium text-[#f5f0e5]">
            Editable SQLite Query (Local WebAssembly)
          </label>
          <span className="font-mono text-[11px] text-[#a39e95]">
            Runs in local Web Worker · 4s timeout guard
          </span>
        </div>
        <p className="mt-1 text-xs text-[#a39e95]">{program.taskPrompt}</p>

        <textarea
          id="sql-editor"
          rows={9}
          spellCheck={false}
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault();
              void handleRunSql();
            }
          }}
          className="mt-3 w-full rounded-xl border border-[#f5f0e5]/16 bg-[#14181c] p-3.5 font-mono text-xs leading-relaxed text-[#f5f0e5] transition-colors focus:border-[#ff5138] focus:outline-none"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isRunning}
              onClick={() => void handleRunSql()}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#ff5138] px-4 py-2 text-xs font-semibold text-[#080a0c] transition-all hover:bg-[#ff6954] active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isRunning ? 'Executing...' : 'Run SQL'}</span>
            </button>
            <button
              type="button"
              disabled={isRunning}
              onClick={handleResetQuery}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/18 bg-[#14181c] px-4 py-2 text-xs font-medium text-[#f5f0e5] transition-colors hover:border-[#f5f0e5]/40"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Query</span>
            </button>
            {!confirmResetDb ? (
              <button
                type="button"
                disabled={isRunning}
                onClick={() => setConfirmResetDb(true)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#f5f0e5]/14 px-3.5 py-2 text-xs font-medium text-[#a39e95] transition-colors hover:border-[#f5f0e5]/35 hover:text-[#f5f0e5]"
              >
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Seed DB</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#ff5138]/45 bg-[#ff5138]/12 px-3 py-1 text-xs">
                <span className="text-[#f5f0e5]">Restore seed tables?</span>
                <button
                  type="button"
                  onClick={() => void handleResetDatabase()}
                  className="cursor-pointer font-semibold text-[#ff5138] hover:underline"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetDb(false)}
                  className="cursor-pointer text-[#a39e95] hover:text-[#f5f0e5]"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
          <span className="font-mono text-[11px] text-[#a39e95]">Ctrl/Cmd + Enter to run</span>
        </div>

        {dbResetNotice && (
          <div
            role="status"
            className="mt-3 rounded-xl border border-[#4ade80]/40 bg-[#4ade80]/10 px-3.5 py-2 text-xs text-[#f5f0e5]"
          >
            {dbResetNotice}
          </div>
        )}
      </div>

      {/* Execution output or error */}
      {outcome && !outcome.ok && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-[#ff5138]/60 bg-[#ff5138]/12 p-4 text-sm text-[#f5f0e5]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5138]" aria-hidden="true" />
          <div>
            <div className="font-semibold text-[#ff8e7e]">SQLite Error</div>
            <p className="mt-1 font-mono text-xs leading-relaxed text-[#f5f0e5]">
              {outcome.error}
            </p>
          </div>
        </div>
      )}

      {outcome && outcome.ok && (
        <div className="space-y-4">
          {outcome.resultSets.length === 0 ? (
            <div className="rounded-xl border border-[#4ade80]/40 bg-[#4ade80]/10 p-4 text-xs text-[#f5f0e5]">
              Statement executed successfully ({outcome.rowsModified} row
              {outcome.rowsModified === 1 ? '' : 's'} affected · {outcome.elapsedMs} ms). Run a{' '}
              <span className="font-mono">SELECT</span> statement to inspect updated rows.
            </div>
          ) : (
            outcome.resultSets.map((resultSet, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f0e5]/10 px-4 py-2.5 text-xs">
                  <span className="font-medium text-[#f5f0e5]">
                    Query Result{outcome.resultSets.length > 1 ? ` #${idx + 1}` : ''}
                  </span>
                  <span className="font-mono tabular-nums text-[#a39e95]">
                    {resultSet.rows.length} row{resultSet.rows.length === 1 ? '' : 's'} ·{' '}
                    {resultSet.columns.length} column{resultSet.columns.length === 1 ? '' : 's'} ·{' '}
                    {outcome.elapsedMs} ms
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#f5f0e5]/10 bg-[#14181c] font-mono text-[#a39e95]">
                        {resultSet.columns.map((col) => (
                          <th key={col} scope="col" className="whitespace-nowrap px-4 py-2.5 font-medium">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f5f0e5]/8 font-mono tabular-nums">
                      {resultSet.rows.length === 0 ? (
                        <tr>
                          <td
                            colSpan={Math.max(1, resultSet.columns.length)}
                            className="px-4 py-6 text-center text-[#a39e95]"
                          >
                            Query returned 0 rows.
                          </td>
                        </tr>
                      ) : (
                        resultSet.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#14181c]">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="whitespace-nowrap px-4 py-2 text-[#f5f0e5]">
                                {cell === null ? (
                                  <span className="italic text-[#a39e95]">NULL</span>
                                ) : (
                                  String(cell)
                                )}
                              </td>
                            ))}
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Collapsible Schema Explorer */}
      <div className="overflow-hidden rounded-xl border border-[#f5f0e5]/12 bg-[#0d1013]">
        <button
          type="button"
          onClick={() => setShowSchema((prev) => !prev)}
          aria-expanded={showSchema}
          className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-medium text-[#f5f0e5] hover:bg-[#14181c]"
        >
          <span>Seeded Database Schema (STUD_MEMBER &amp; DEPARTMENT)</span>
          {showSchema ? (
            <ChevronUp className="h-4 w-4 text-[#a39e95]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#a39e95]" aria-hidden="true" />
          )}
        </button>

        {showSchema && (
          <div className="grid gap-4 border-t border-[#f5f0e5]/10 p-4 md:grid-cols-2">
            {DBMS_SCHEMA_SUMMARY.map((tbl) => (
              <div
                key={tbl.tableName}
                className="rounded-xl border border-[#f5f0e5]/10 bg-[#14181c] p-3.5"
              >
                <div className="font-mono text-xs font-semibold text-[#ff5138]">
                  {tbl.tableName}
                </div>
                <p className="mt-1 text-xs text-[#a39e95]">{tbl.description}</p>
                <ul className="mt-3 space-y-1.5 font-mono text-[11px]">
                  {tbl.columns.map((col) => (
                    <li
                      key={col.name}
                      className="flex items-baseline justify-between gap-2 border-b border-[#f5f0e5]/6 pb-1 last:border-0 last:pb-0"
                    >
                      <span className="text-[#f5f0e5]">{col.name}</span>
                      <span className="text-[#a39e95]">
                        {col.type} · {col.notes}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
