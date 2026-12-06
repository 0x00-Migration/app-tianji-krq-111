/**
 * Dopame OS port: upstream built isolated-vm transferable references here.
 * With the worker-thread sandbox (see `./sandbox-worker.ts`), values cross
 * the boundary as structured-clone data and the host strips anything that
 * cannot travel, so the proxy is a plain passthrough kept for its callers.
 */

export function createSandboxProxy(
  obj: Record<string, any>,
  _forbiddenKeys: string[] = []
): Record<string, any> {
  return obj;
}
