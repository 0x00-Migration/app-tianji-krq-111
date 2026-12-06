/**
 * Dopame OS port: upstream transformed script code with esbuild, whose npm
 * package ships a native binary that cannot be bundled into the backend.
 * The server already depends on `typescript`, whose transpiler is pure JS
 * and bundles fine, so both transforms now use `ts.transpileModule`.
 */
import { createHash } from 'node:crypto';
import ts from 'typescript';

export const TRANSFORM_CACHE_MAX_SIZE = 500;
export const TRANSFORM_CACHE_MAX_ENTRY_BYTES = 256 * 1024;
export const TRANSFORM_CACHE_MAX_TOTAL_BYTES = 16 * 1024 * 1024;

interface TransformCacheEntry {
  code: string;
  bytes: number;
}

const transformCache = new Map<string, TransformCacheEntry>();
const inFlightTransforms = new Map<string, Promise<string>>();
let transformCacheTotalBytes = 0;

function buildTransformCacheKey(
  format: 'esm' | 'cjs',
  sourceCode: string
): string {
  const digest = createHash('sha256').update(sourceCode).digest('hex');
  return `${format}:${sourceCode.length}:${digest}`;
}

function readTransformCache(key: string): string | undefined {
  const cached = transformCache.get(key);
  if (cached === undefined) {
    return undefined;
  }

  // Refresh insertion order for LRU eviction.
  transformCache.delete(key);
  transformCache.set(key, cached);
  return cached.code;
}

export function writeTransformCache(key: string, code: string): void {
  const bytes = Buffer.byteLength(code);
  const existing = transformCache.get(key);
  if (existing !== undefined) {
    transformCache.delete(key);
    transformCacheTotalBytes -= existing.bytes;
  }

  if (bytes > TRANSFORM_CACHE_MAX_ENTRY_BYTES) {
    return;
  }

  while (
    transformCache.size >= TRANSFORM_CACHE_MAX_SIZE ||
    transformCacheTotalBytes + bytes > TRANSFORM_CACHE_MAX_TOTAL_BYTES
  ) {
    const oldest = transformCache.entries().next().value;
    if (oldest === undefined) {
      break;
    }
    const [oldestKey, oldestEntry] = oldest;
    transformCache.delete(oldestKey);
    transformCacheTotalBytes -= oldestEntry.bytes;
  }

  transformCache.set(key, { code, bytes });
  transformCacheTotalBytes += bytes;
}

export function clearTransformCache(): void {
  transformCache.clear();
  inFlightTransforms.clear();
  transformCacheTotalBytes = 0;
}

export function getTransformCacheStats(): {
  size: number;
  totalBytes: number;
  inFlightSize: number;
} {
  return {
    size: transformCache.size,
    totalBytes: transformCacheTotalBytes,
    inFlightSize: inFlightTransforms.size,
  };
}

async function getOrTransformCode(
  format: 'esm' | 'cjs',
  sourceCode: string
): Promise<string> {
  const cacheKey = buildTransformCacheKey(format, sourceCode);
  const cached = readTransformCache(cacheKey);
  if (cached !== undefined) {
    return cached;
  }

  const inFlight = inFlightTransforms.get(cacheKey);
  if (inFlight !== undefined) {
    return inFlight;
  }

  const promise = (async () => {
    const res = ts.transpileModule(sourceCode, {
      fileName: `worker.${format === 'cjs' ? 'cjs' : 'mjs'}.ts`,
      compilerOptions: {
        module:
          format === 'cjs'
            ? ts.ModuleKind.CommonJS
            : ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ESNext,
        removeComments: false,
      },
      reportDiagnostics: false,
    });

    writeTransformCache(cacheKey, res.outputText);
    return res.outputText;
  })().finally(() => {
    if (inFlightTransforms.get(cacheKey) === promise) {
      inFlightTransforms.delete(cacheKey);
    }
  });

  inFlightTransforms.set(cacheKey, promise);
  return promise;
}

/**
 * Transform Typescript code to ES6 code
 */
export async function transformTypescriptCode(sourceCode: string) {
  return getOrTransformCode('esm', sourceCode);
}

export async function transformWorkerModuleCode(sourceCode: string) {
  return getOrTransformCode('cjs', sourceCode);
}
