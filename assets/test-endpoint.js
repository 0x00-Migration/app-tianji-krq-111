/**
 * Dopame OS port — the app's built-in HTTP test endpoint.
 *
 * Tianji's uptime monitor needs a URL it can poll. A Dopame app's own backend
 * does not listen on TCP (the runtime serves it over a socket file), so the
 * packaged app would have nothing local to watch, and the card's "新建对测试
 * 接口的 HTTP 监控" step would have no target. This tiny HTTP server is started
 * by the adapter as a child process on 127.0.0.1 and is reachable over TCP like
 * any other local service; the monitor watches http://127.0.0.1:<port>/health.
 *
 * Run by the same JS runtime the backend runs on (Bun on Dopame OS):
 *   <runtime> test-endpoint.js 37871
 * It prints `PORT <n>` once listening, so the adapter can pick a free port by
 * passing 0, and `TMPDIR`-style env it needs nothing else.
 */
import http from 'node:http';

const requestedPort = Number(process.argv[2] ?? 0);

function body(extra) {
  return JSON.stringify({
    status: 'ok',
    app: 'tianji',
    service: 'test-endpoint',
    time: new Date().toISOString(),
    ...extra,
  });
}

const server = http.createServer((req, res) => {
  const url = req.url ?? '/';
  const path = url.split('?')[0];
  if (path === '/health' || path === '/') {
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    res.end(body({ path }));
    return;
  }
  res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' });
  res.end(body({ status: 'not-found', path }));
});

server.on('error', (error) => {
  console.error('[test-endpoint]', error && error.message ? error.message : error);
  process.exit(1);
});

server.listen(requestedPort, '127.0.0.1', () => {
  const address = server.address();
  console.log(`PORT ${address && typeof address === 'object' ? address.port : requestedPort}`);
});
