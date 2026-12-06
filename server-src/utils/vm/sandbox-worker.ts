/**
 * Dopame OS port: worker-thread sandbox on node:vm.
 *
 * Upstream ran user scripts (custom monitors, function workers) inside
 * isolated-vm, whose V8 addon cannot load under Bun's JavaScriptCore. This
 * module keeps the same call shape but executes the script inside a
 * worker thread running a plain node:vm context:
 *
 *  - the script has no require/process/Buffer: only `console` (captured)
 *    and an async `request(config)` helper, plus the injected globals;
 *  - the worker file is a committed asset (`sandbox-worker.js`), resolved
 *    through TIANJI_ASSETS_DIR, so nothing is written to the temp dir;
 *  - network calls come back to this process, go through the same SSRF
 *    sanitizer as upstream, and are answered asynchronously;
 *  - a wall-clock timeout terminates the worker, which also kills runaway
 *    loops (vm timeouts only cover synchronous execution).
 *
 * node:vm is not a hard security boundary; on a single-user desktop OS the
 * scripts a user writes for their own monitors are their own code. See
 * README "Limitations".
 */
import axios, { type AxiosRequestConfig } from 'axios';
import { Worker } from 'worker_threads';
import path from 'path';
import {
  FORBIDDEN_AXIOS_CONFIG_KEYS,
  sanitizeAxiosRequestConfig,
} from '../ssrf.js';
import { logger } from '../logger.js';

export interface WorkerSandboxResult {
  logger: any[][];
  result: any;
  error?: any;
  usage: number;
}

function resolveSandboxWorkerFile(): string {
  const assetsDir = process.env.TIANJI_ASSETS_DIR;
  if (assetsDir) {
    return path.join(assetsDir, 'sandbox-worker.js');
  }
  return path.resolve(process.cwd(), 'sandbox-worker.js');
}

/**
 * The worker exchanges plain structured-clone data. Replace anything that
 * cannot travel (functions, class instances) with a descriptive stub so the
 * host never fails on serialization.
 */
function cloneForWorker(value: unknown, depth = 0): unknown {
  if (value === null || value === undefined) {
    return value;
  }
  const t = typeof value;
  if (t === 'string' || t === 'number' || t === 'boolean' || t === 'bigint') {
    return value;
  }
  if (t === 'function') {
    return {
      __tianji_port_stub: 'Functions cannot cross the sandbox boundary.',
    };
  }
  if (t !== 'object') {
    return undefined;
  }
  if (depth > 6) {
    return undefined;
  }
  if (Array.isArray(value)) {
    return value.slice(0, 1000).map((item) => cloneForWorker(item, depth + 1));
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (value instanceof Map || value instanceof Set) {
    return {
      __tianji_port_stub: `${value.constructor.name} cannot cross the sandbox boundary.`,
    };
  }
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    out[key] = cloneForWorker(item, depth + 1);
  }
  return out;
}

export async function runCodeInWorkerSandbox(
  code: string,
  options: {
    globals?: Record<string, any>;
    timeoutMs?: number;
    requestPayloadBytes?: number;
  } = {}
): Promise<WorkerSandboxResult> {
  const start = Date.now();
  const workerFile = resolveSandboxWorkerFile();
  const timeoutMs =
    options.timeoutMs && options.timeoutMs > 0 ? options.timeoutMs : 10_000;

  const worker = new Worker(workerFile);
  let settled = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const cleanup = () => {
    if (timer) {
      clearTimeout(timer);
    }
  };

  return new Promise<WorkerSandboxResult>((resolve, reject) => {
    timer = setTimeout(() => {
      worker.terminate().catch(() => {});
      if (!settled) {
        settled = true;
        cleanup();
        reject(new Error('Sandbox execution timed out'));
      }
    }, timeoutMs + 2_000);

    worker.on('message', (message: any) => {
      if (!message || settled) {
        return;
      }

      if (message.type === 'request') {
        const requestId = message.requestId as number;
        (async () => {
          try {
            const safeConfig = await sanitizeAxiosRequestConfig(
              message.config as AxiosRequestConfig
            );
            const result = await axios.request(safeConfig);
            if (!settled) {
              worker.postMessage({
                type: 'requestResult',
                requestId,
                success: true,
                result: {
                  headers: { ...result.headers },
                  data: result.data,
                  status: result.status,
                },
              });
            }
          } catch (error) {
            if (!settled) {
              worker.postMessage({
                type: 'requestResult',
                requestId,
                success: false,
                error: error instanceof Error ? error.message : String(error),
              });
            }
          }
        })();
        return;
      }

      if (message.type === 'result') {
        settled = true;
        cleanup();
        if (message.success) {
          resolve({
            logger: Array.isArray(message.logger) ? message.logger : [],
            result: message.result,
            usage: message.usage ?? Date.now() - start,
          });
        } else {
          resolve({
            logger: Array.isArray(message.logger) ? message.logger : [],
            result: undefined,
            error: new Error(message.error || 'Unknown sandbox error'),
            usage: message.usage ?? Date.now() - start,
          });
        }
        worker.terminate().catch(() => {});
      }
    });

    worker.on('error', (error) => {
      if (!settled) {
        settled = true;
        cleanup();
        reject(error);
      }
    });

    worker.on('exit', (code_) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      reject(new Error(`Sandbox worker stopped (exit code ${code_})`));
    });

    worker.postMessage({
      type: 'run',
      code,
      globals: cloneForWorker(options.globals ?? {}),
      timeoutMs,
      forbiddenRequestKeys: FORBIDDEN_AXIOS_CONFIG_KEYS,
    });

    logger.debug?.(`[sandbox] worker started for ${timeoutMs}ms budget`);
  });
}
