/// <reference lib="webworker" />
import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js';
import sqlWasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url';
import { DBMS_SEED_SQL } from './dbmsSeed';

export interface SqlWorkerRequest {
  id: number;
  type: 'exec' | 'reset';
  sql?: string;
}

export interface SqlResultSet {
  columns: string[];
  rows: (string | number | null)[][];
}

export interface SqlWorkerResponse {
  id: number;
  ok: boolean;
  resultSets?: SqlResultSet[];
  rowsModified?: number;
  elapsedMs?: number;
  error?: string;
}

let sqlModulePromise: Promise<SqlJsStatic> | null = null;
let db: Database | null = null;

async function ensureDatabase(): Promise<Database> {
  if (!sqlModulePromise) {
    sqlModulePromise = initSqlJs({
      locateFile: () => sqlWasmUrl,
    });
  }
  const SQL = await sqlModulePromise;
  if (!db) {
    db = new SQL.Database();
    db.run(DBMS_SEED_SQL);
  }
  return db;
}

async function resetDatabase(): Promise<void> {
  if (!sqlModulePromise) {
    sqlModulePromise = initSqlJs({
      locateFile: () => sqlWasmUrl,
    });
  }
  const SQL = await sqlModulePromise;
  if (db) {
    db.close();
  }
  db = new SQL.Database();
  db.run(DBMS_SEED_SQL);
}

self.onmessage = async (event: MessageEvent<SqlWorkerRequest>) => {
  const { id, type, sql } = event.data;
  const started = performance.now();

  try {
    if (type === 'reset') {
      await resetDatabase();
      const response: SqlWorkerResponse = {
        id,
        ok: true,
        resultSets: [],
        rowsModified: 0,
        elapsedMs: Math.round(performance.now() - started),
      };
      self.postMessage(response);
      return;
    }

    const trimmed = (sql ?? '').trim();
    if (!trimmed) {
      const response: SqlWorkerResponse = {
        id,
        ok: false,
        error: 'SQL query cannot be empty. Enter a valid SQLite statement.',
      };
      self.postMessage(response);
      return;
    }

    const database = await ensureDatabase();
    const rawResults = database.exec(trimmed);
    const rowsModified = database.getRowsModified();

    const resultSets: SqlResultSet[] = rawResults.map((set) => ({
      columns: set.columns,
      rows: set.values.map((row) =>
        row.map((cell) => {
          if (cell === null || cell === undefined) return null;
          if (typeof cell === 'number' || typeof cell === 'string') return cell;
          return `[BLOB ${cell.byteLength}B]`;
        })
      ),
    }));

    const response: SqlWorkerResponse = {
      id,
      ok: true,
      resultSets,
      rowsModified,
      elapsedMs: Math.round(performance.now() - started),
    };
    self.postMessage(response);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'SQL execution failed.';
    const response: SqlWorkerResponse = {
      id,
      ok: false,
      error: message,
    };
    self.postMessage(response);
  }
};
