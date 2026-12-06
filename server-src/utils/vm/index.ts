/**
 * Dopame OS port: the isolated-vm backend is replaced by the worker-thread
 * sandbox in `./sandbox-worker.js` (see the file header there). The public
 * surface that the rest of the server imports is kept: `runCodeInVM` for
 * custom monitors and `runCodeInIVM` for function workers.
 */
import { runCodeInWorkerSandbox } from './sandbox-worker.js';
import { env } from '../env.js';
import { logger } from '../logger.js';

export interface VMExecutionResult {
  logger: any[][];
  result: any;
  error?: any;
  usage: number;
  cpuTime?: number;
  memoryUsage?: Record<string, number>;
}

export async function runCodeInVM(
  _code: string
): Promise<VMExecutionResult> {
  const code = `;(async () => {${_code}})();`;

  try {
    const ret = await runCodeInWorkerSandbox(code, {
      timeoutMs: env.sandbox.timeout,
    });
    return {
      logger: ret.logger,
      result: ret.result,
      error: ret.error,
      usage: ret.usage,
    };
  } catch (err) {
    logger.error('[Monitor] sandbox execution failed:', err);
    throw err;
  }
}

/**
 * Only used to run sandboxed code (kept for compatibility; on Dopame OS this
 * is the same worker sandbox as above).
 */
export async function runCodeInIVM(
  _code: string,
  globals: Record<string, any> = {},
  options: { requestPayloadBytes?: number } = {}
): Promise<VMExecutionResult> {
  // Minimal prelude replacing upstream's isolate environment script: worker
  // code built by `execWorker` references `reproxy`, which in upstream came
  // from the isolated-vm bridge. Values here are plain clones already.
  const prelude = `const reproxy = (x) => x;\n`;
  const ret = await runCodeInWorkerSandbox(`${prelude}${_code}`, {
    globals,
    timeoutMs: env.sandbox.timeout,
    requestPayloadBytes: options.requestPayloadBytes,
  });
  return {
    logger: ret.logger,
    result: ret.result,
    error: ret.error,
    usage: ret.usage,
  };
}
