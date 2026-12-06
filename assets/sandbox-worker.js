/**
 * Dopame OS port: sandbox worker for Tianji user scripts.
 *
 * Runs inside a worker thread (worker_threads) under Bun or Node. The script
 * from the host is executed in a `node:vm` context that has no require, no
 * process, no Buffer — only:
 *   - console (log/warn/error, captured and shipped back),
 *   - an async request(config) helper (the host applies the same SSRF
 *     sanitizer as the upstream isolate bridge),
 *   - the plain globals the host injected.
 * A wall-clock timer also guards the event loop: a busy loop that the vm
 * timeout cannot observe is stopped by the host terminating this worker.
 *
 * This file is a committed app asset; the host resolves it through
 * TIANJI_ASSETS_DIR (see server-src/utils/vm/sandbox-worker.ts).
 */
'use strict';

const { parentPort } = require('worker_threads');
const vm = require('node:vm');
const util = require('node:util');

function cloneForMessage(value) {
  if (value === undefined) {
    return null;
  }
  try {
    const seen = new WeakSet();
    const walk = (item, depth) => {
      if (item === null || typeof item !== 'object') {
        if (typeof item === 'function') {
          return '[Function]';
        }
        if (typeof item === 'bigint') {
          return item.toString();
        }
        return item;
      }
      if (depth > 8 || seen.has(item)) {
        return '[Truncated]';
      }
      seen.add(item);
      if (item instanceof Error) {
        return { name: item.name, message: item.message, stack: item.stack };
      }
      if (Array.isArray(item)) {
        return item.slice(0, 1000).map((entry) => walk(entry, depth + 1));
      }
      const out = {};
      for (const key of Object.keys(item)) {
        out[key] = walk(item[key], depth + 1);
      }
      return out;
    };
    return walk(value, 0);
  } catch (error) {
    return '[Unserializable]';
  }
}

parentPort.on('message', async (message) => {
  if (!message || message.type !== 'run') {
    return;
  }

  const code = String(message.code || '');
  const timeoutMs = Number(message.timeoutMs) > 0 ? Number(message.timeoutMs) : 10000;
  const forbiddenRequestKeys = Array.isArray(message.forbiddenRequestKeys)
    ? message.forbiddenRequestKeys
    : [];
  const logger = [];
  const pendingRequests = new Map();
  let nextRequestId = 1;

  parentPort.on('message', (reply) => {
    if (!reply || reply.type !== 'requestResult' || !pendingRequests.has(reply.requestId)) {
      return;
    }
    const pending = pendingRequests.get(reply.requestId);
    pendingRequests.delete(reply.requestId);
    if (reply.success) {
      pending.resolve(reply.result);
    } else {
      pending.reject(new Error(reply.error || 'Request failed'));
    }
  });

  const sandboxConsole = {
    log: (...args) => logger.push(['log', Date.now(), ...args.map((a) => util.inspect(a, { depth: 6 }))]),
    warn: (...args) => logger.push(['warn', Date.now(), ...args.map((a) => util.inspect(a, { depth: 6 }))]),
    error: (...args) => logger.push(['error', Date.now(), ...args.map((a) => util.inspect(a, { depth: 6 }))]),
  };

  const request = (config) => {
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
      return Promise.reject(new Error('Request config must be an object.'));
    }
    for (const key of forbiddenRequestKeys) {
      if (config[key] !== undefined) {
        return Promise.reject(new Error('Request option "' + key + '" is not allowed.'));
      }
    }
    const requestId = nextRequestId++;
    return new Promise((resolve, reject) => {
      pendingRequests.set(requestId, { resolve, reject });
      parentPort.postMessage({
        type: 'request',
        requestId,
        config: cloneForMessage(config),
      });
    });
  };

  const context = vm.createContext(
    { console: sandboxConsole, request },
    { codeGeneration: { strings: false, wasm: false } }
  );

  // Host-injected globals (e.g. function worker payloads).
  const globals = message.globals;
  if (globals && typeof globals === 'object') {
    for (const [key, value] of Object.entries(globals)) {
      try {
        Object.defineProperty(context, key, {
          value,
          writable: true,
          enumerable: true,
          configurable: true,
        });
      } catch {
        // Skip globals that cannot be defined.
      }
    }
  }

  const start = Date.now();
  let wallTimer;
  try {
    const script = new vm.Script(code, { filename: 'tianji-sandbox.js' });
    const result = script.runInContext(context, {
      timeout: Math.max(1000, timeoutMs - 500),
      displayErrors: true,
    });

    wallTimer = setTimeout(() => {
      try {
        parentPort.postMessage({
          type: 'result',
          success: false,
          error: 'Sandbox execution timed out',
          logger: cloneForMessage(logger),
          usage: Date.now() - start,
        });
        parentPort.close();
      } catch {}
    }, timeoutMs);

    // If the promise never settles the wall timer above answers for us; the
    // host terminates this worker after its own, slightly larger budget.
    const awaited = await result;
    clearTimeout(wallTimer);
    parentPort.postMessage({
      type: 'result',
      success: true,
      result: cloneForMessage(awaited),
      logger: cloneForMessage(logger),
      usage: Date.now() - start,
    });
  } catch (error) {
    if (wallTimer) {
      clearTimeout(wallTimer);
    }
    parentPort.postMessage({
      type: 'result',
      success: false,
      error: error && error.message ? String(error.message) : String(error),
      logger: cloneForMessage(logger),
      usage: Date.now() - start,
    });
  } finally {
    parentPort.close();
  }
});
