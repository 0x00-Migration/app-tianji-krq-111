/**
 * Dopame OS port: upstream ran native ESM workers (with pinned shared
 * modules) inside an isolated-vm isolate with a custom linker. The Dopame
 * runtime runs the server under Bun, which cannot load isolated-vm, so this
 * degrades to the plain worker-thread sandbox: module-style worker code is
 * transformed to CommonJS and executed as a script. Shared modules
 * (`@shared/...` imports) are NOT linked in the Dopame port; see README
 * "Limitations". The size guards are kept.
 */
import { transformWorkerModuleCode } from './utils.js';
import { runCodeInWorkerSandbox } from './sandbox-worker.js';
import { env } from '../env.js';
import type { VMExecutionResult } from './index.js';

export interface WorkerModuleArtifact {
  importAlias: string;
  compiledCode: string;
}

export interface RunWorkerModuleOptions {
  modules: WorkerModuleArtifact[];
  globals?: Record<string, any>;
  requestPayload: Record<string, any>;
  requestPayloadBytes?: number;
  context: Record<string, any>;
}

const MAX_WORKER_SHARED_MODULES = 16;
const MAX_WORKER_MODULE_GRAPH_BYTES = 1024 * 1024;

export async function runWorkerModuleInIVM(
  workerSource: string,
  options: RunWorkerModuleOptions
): Promise<VMExecutionResult> {
  if (options.modules.length > MAX_WORKER_SHARED_MODULES) {
    throw new Error(
      `A worker can load at most ${MAX_WORKER_SHARED_MODULES} shared modules`
    );
  }
  const graphSize = options.modules.reduce(
    (total, module) => total + Buffer.byteLength(module.compiledCode, 'utf8'),
    Buffer.byteLength(workerSource, 'utf8')
  );
  if (graphSize > MAX_WORKER_MODULE_GRAPH_BYTES) {
    throw new Error('Worker module graph exceeds the 1 MB limit');
  }

  if (options.modules.length > 0) {
    throw new Error(
      'Shared modules are not supported in the Dopame OS port of Tianji: rewrite the worker as a single self-contained script.'
    );
  }

  const executableCode = /^\s*export\s/m.test(workerSource)
    ? await transformWorkerModuleCode(workerSource).then((code) => `
        const __tianjiWorkerModule = (() => {
          const module = { exports: {} };
          const exports = module.exports;
          ${code}
          return module.exports;
        })();
        if (typeof __tianjiWorkerModule === 'function') {
          return __tianjiWorkerModule(globalThis.__requestPayload, globalThis.__workerContext);
        }
        return __tianjiWorkerModule;
      `)
    : workerSource;

  const ret = await runCodeInWorkerSandbox(
    `(async () => {\n${executableCode}\n})();`,
    {
      globals: {
        __requestPayload: options.requestPayload,
        __workerContext: options.context,
        ...(options.globals ?? {}),
      },
      timeoutMs: env.sandbox.timeout,
      requestPayloadBytes: options.requestPayloadBytes,
    }
  );

  return {
    logger: ret.logger,
    result: ret.result,
    error: ret.error,
    usage: ret.usage,
  };
}
