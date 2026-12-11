import type { SqlResultSet, SqlWorkerRequest, SqlWorkerResponse } from './sqlWorker';

export type SqlExecOutcome =
  | {
      ok: true;
      resultSets: SqlResultSet[];
      rowsModified: number;
      elapsedMs: number;
    }
  | {
      ok: false;
      error: string;
      timedOut?: boolean;
    };

const DEFAULT_TIMEOUT_MS = 4000;

class SqlWorkerManager {
  private worker: Worker | null = null;
  private nextRequestId = 1;

  private getWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker(new URL('./sqlWorker.ts', import.meta.url), {
        type: 'module',
      });
    }
    return this.worker;
  }

  private terminateWorker(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }

  private send(payload: Omit<SqlWorkerRequest, 'id'>, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<SqlExecOutcome> {
    return new Promise((resolve) => {
      let settled = false;
      const id = this.nextRequestId++;
      const worker = this.getWorker();

      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        this.terminateWorker();
        resolve({
          ok: false,
          timedOut: true,
          error: `Query exceeded the ${timeoutMs / 1000}s safety limit and the SQLite worker was terminated. Check for unbounded cross joins or recursive loops.`,
        });
      }, timeoutMs);

      const onMessage = (event: MessageEvent<SqlWorkerResponse>) => {
        if (event.data.id !== id || settled) return;
        settled = true;
        cleanup();
        if (event.data.ok) {
          resolve({
            ok: true,
            resultSets: event.data.resultSets ?? [],
            rowsModified: event.data.rowsModified ?? 0,
            elapsedMs: event.data.elapsedMs ?? 0,
          });
        } else {
          resolve({
            ok: false,
            error: event.data.error ?? 'Unknown SQLite error.',
          });
        }
      };

      const onError = (event: ErrorEvent) => {
        if (settled) return;
        settled = true;
        cleanup();
        this.terminateWorker();
        resolve({
          ok: false,
          error: event.message || 'SQLite worker failed to execute the query.',
        });
      };

      const cleanup = () => {
        window.clearTimeout(timer);
        worker.removeEventListener('message', onMessage);
        worker.removeEventListener('error', onError);
      };

      worker.addEventListener('message', onMessage);
      worker.addEventListener('error', onError);
      worker.postMessage({ id, ...payload });
    });
  }

  public execute(sql: string, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<SqlExecOutcome> {
    return this.send({ type: 'exec', sql }, timeoutMs);
  }

  public reset(): Promise<SqlExecOutcome> {
    return this.send({ type: 'reset' }, DEFAULT_TIMEOUT_MS);
  }
}

export const sqlRunner = new SqlWorkerManager();
