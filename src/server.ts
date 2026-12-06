/**
 * Tianji for Dopame OS — backend entry (adapter).
 *
 * Responsibilities, in order:
 *  1. Point the environment at the app's data dir (ACDE_APP_DATA) and at
 *     the assets shipped beside this bundle (TIANJI_ASSETS_DIR).
 *  2. Bootstrap the bundled PostgreSQL (first run: initdb; then start it in
 *     the foreground of this process group, listening on a Unix socket in
 *     ACDE_APP_SOCKETS on Linux, or 127.0.0.1 for local Windows dev).
 *  3. Apply the Prisma migrations with a small built-in runner (the packaged
 *     app has no Prisma CLI; the SQL files ship in server-src/prisma).
 *  4. Set the env the patched Tianji server expects and hand over to it.
 *
 * The Dopame runtime turns the server's listen(port) into the app's private
 * socket, ends this process group when the app closes (which also ends
 * PostgreSQL), and the page talks to the server same-origin.
 */
import path from 'node:path';
import fs from 'node:fs';
import net from 'node:net';
import { spawn, type ChildProcess } from 'node:child_process';
import { createHash, randomUUID, randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IS_WIN = process.platform === 'win32';

// This file is bundled into backend/src/server.js; the backend.files
// directories are copied next to it at their project-relative paths.
const BACKEND_ROOT = path.resolve(__dirname, '..');
const ASSETS_DIR = process.env.TIANJI_ASSETS_DIR ?? path.join(BACKEND_ROOT, 'assets');
const VENDOR_ROOT = process.env.TIANJI_VENDOR_DIR ?? path.join(BACKEND_ROOT, 'vendor');

const APP_DATA = process.env.ACDE_APP_DATA ?? process.cwd();
const SOCKETS_DIR = process.env.ACDE_APP_SOCKETS ?? path.join(APP_DATA, 'sockets');

const PG_DATA = path.join(APP_DATA, 'postgres');
const PG_TMP = path.join(APP_DATA, 'tmp');
const PG_DB = 'tianji';
const PG_USER = 'tianji';
// On Dopame OS the socket becomes <SOCKETS_DIR>/.s.PGSQL.5432 (14 bytes,
// within the runtime's 30-byte budget for socket names). Windows has no
// socket files, so local development listens on loopback instead, where 5432
// is often taken by another app: a different port keeps the two apart.
const PG_PORT = Number(process.env.TIANJI_PG_PORT) || (IS_WIN ? 55432 : 5432);

const MIGRATIONS_DIR = path.join(BACKEND_ROOT, 'server-src', 'prisma', 'migrations');

// The port the runtime points the window at (acde.config.jsonc backend.port).
// The port the runtime points the window at (acde.config.jsonc backend.port);
// it is also the port the backend listens on.
const APP_PORT = Number(process.env.PORT) || 3000;


function log(...args: unknown[]) {
  console.log('[tianji-port]', ...args);
}

function pgDir(): string {
  if (process.env.TIANJI_PG_DIR) {
    return process.env.TIANJI_PG_DIR;
  }
  // The linux-x64 directory is the embedded-postgres package laid out flat
  // (bin/ lib/ share/); the npm win32 package keeps the same tree under
  // native/, so local Windows development gets the nested root.
  const root = path.join(VENDOR_ROOT, 'postgres', IS_WIN ? 'win32-x64' : 'linux-x64');
  const nested = path.join(root, 'native');
  if (!fs.existsSync(path.join(root, 'bin')) && fs.existsSync(path.join(nested, 'bin'))) {
    return nested;
  }
  return root;
}

/**
 * npm strips symlinks when it packs the embedded-postgres packages; the
 * shipped pg-symlinks.json lists the soname links the binaries need. Recreate
 * them (falling back to copies where symlinks are not permitted).
 */
function hydratePgSymlinks(root: string) {
  const manifestPath = path.join(root, 'pg-symlinks.json');
  if (!fs.existsSync(manifestPath)) {
    return;
  }
  const links: Array<{ source: string; target: string }> = JSON.parse(
    fs.readFileSync(manifestPath, 'utf-8')
  );
  for (const { source, target } of links) {
    // Entries look like { source: 'native/lib/x', target: 'native/lib/y' },
    // relative to the package root that held `native/`.
    const src = path.join(root, source.replace(/^native[\\/]/, ''));
    const tgt = path.join(root, target.replace(/^native[\\/]/, ''));
    if (fs.existsSync(tgt)) {
      continue;
    }
    try {
      fs.symlinkSync(path.relative(path.dirname(tgt), src), tgt);
    } catch {
      try {
        fs.copyFileSync(src, tgt);
        log(`copied ${path.basename(tgt)} (symlink not permitted)`);
      } catch {
        log(`warn: could not materialize ${path.basename(tgt)}`);
      }
    }
  }
}

/** PostgreSQL's executables must keep their executable bit. A git checkout on
 * Windows stores no file modes, so the packaged copy can arrive as 0644 and
 * `spawn` would fail with EACCES; set it again before the first run. */
function ensureExecutable(root: string) {
  if (IS_WIN) {
    return;
  }
  for (const name of ['initdb', 'postgres', 'pg_ctl']) {
    const file = path.join(root, 'bin', name);
    try {
      const mode = fs.statSync(file).mode;
      if ((mode & 0o111) !== 0o111) {
        fs.chmodSync(file, 0o755);
        log(`made ${name} executable (mode was ${(mode & 0o777).toString(8)})`);
      }
    } catch {
      // Missing binary: the caller reports it.
    }
  }
}

function pgEnv(): NodeJS.ProcessEnv {
  // initdb and postgres mis-handle non-ASCII temp paths on some platforms;
  // keep every temp dir inside the app data dir.
  return {
    ...process.env,
    TMP: PG_TMP,
    TEMP: PG_TMP,
    TMPDIR: PG_TMP,
    LC_ALL: 'C',
  };
}

function runForeground(cmd: string, args: string[], env: NodeJS.ProcessEnv): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      env,
      stdio: ['ignore', 'inherit', 'inherit'],
      windowsHide: true,
    });
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${path.basename(cmd)} exited with code ${code}`));
      }
    });
  });
}

async function initdb(root: string) {
  if (fs.existsSync(path.join(PG_DATA, 'PG_VERSION'))) {
    return;
  }
  fs.mkdirSync(PG_DATA, { recursive: true });
  fs.mkdirSync(PG_TMP, { recursive: true });
  log('first run: running initdb');
  const initdbBin = path.join(root, 'bin', IS_WIN ? 'initdb.exe' : 'initdb');
  await runForeground(
    initdbBin,
    ['-D', PG_DATA, '-U', PG_USER, '-E', 'UTF8', '--locale=C', '-A', 'trust'],
    pgEnv()
  );
  log('initdb done');
}

function startPostgres(root: string): ChildProcess {
  const postgresBin = path.join(root, 'bin', IS_WIN ? 'postgres.exe' : 'postgres');
  const args = ['-D', PG_DATA, '-p', String(PG_PORT)];
  if (IS_WIN) {
    // Windows cannot listen on a socket file; local dev only, on loopback.
    args.push('-c', 'listen_addresses=127.0.0.1');
  } else {
    args.push(
      '-c',
      'listen_addresses=',
      '-c',
      `unix_socket_directories=${SOCKETS_DIR}`
    );
  }
  args.push('-c', 'max_connections=40', '-c', 'shared_buffers=32MB');

  const child = spawn(postgresBin, args, {
    env: pgEnv(),
    stdio: ['ignore', 'ignore', 'pipe'],
    windowsHide: true,
  });
  child.on('exit', (code, signal) => {
    log(`postgres exited (code=${code} signal=${signal})`);
  });
  return child;
}

interface PgClient {
  query(text: string): Promise<{ rows: any[]; rowCount?: number }>;
  end(): Promise<void>;
}

async function makeClient(database: string): Promise<PgClient> {
  const { Client } = await import('pg');
  const client = new Client({
    host: IS_WIN ? '127.0.0.1' : SOCKETS_DIR,
    port: PG_PORT,
    user: PG_USER,
    database,
    connectionTimeoutMillis: 4000,
  });
  await client.connect();
  return client as unknown as PgClient;
}

async function waitForPostgres(timeoutMs: number) {
  const started = Date.now();
  for (;;) {
    try {
      const client = await makeClient('postgres');
      await client.end();
      return;
    } catch (error) {
      if (Date.now() - started > timeoutMs) {
        throw new Error(
          `postgres did not become ready in ${timeoutMs}ms: ${String(error)}`
        );
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
}

async function ensureDatabase() {
  const client = await makeClient('postgres');
  try {
    const existing = await client.query(
      `SELECT 1 FROM pg_database WHERE datname = '${PG_DB}'`
    );
    if (existing.rows.length === 0) {
      await client.query(`CREATE DATABASE "${PG_DB}"`);
      log(`created database ${PG_DB}`);
    }
  } finally {
    await client.end();
  }
}

/** The checksum matches what `prisma migrate` records, so a database
 * bootstrapped here stays consistent with upstream tooling. */
function migrationChecksum(sql: string): string {
  return createHash('sha1').update(sql).digest('hex');
}

async function applyMigrations() {
  const client = await makeClient(PG_DB);
  try {
    // The migration SQL has no CONCURRENTLY statements, so one transaction
    // per migration is safe (same as `prisma migrate deploy`).
    await client.query(`CREATE SCHEMA IF NOT EXISTS "_prisma"`);
    await client.query(`
      CREATE TABLE IF NOT EXISTS "_prisma"."_prisma_migrations" (
        "id" VARCHAR(36) PRIMARY KEY,
        "checksum" VARCHAR(64) NOT NULL,
        "finished_at" TIMESTAMPTZ(3),
        "migration_name" VARCHAR(255) NOT NULL,
        "logs" TEXT,
        "rolled_back_at" TIMESTAMPTZ(3),
        "started_at" TIMESTAMPTZ(3) NOT NULL DEFAULT now(),
        "applied_steps_count" INTEGER NOT NULL DEFAULT 0
      )
    `);
    const applied = new Set(
      (
        await client.query(
          `SELECT "migration_name" FROM "_prisma"."_prisma_migrations" WHERE "rolled_back_at" IS NULL`
        )
      ).rows.map((row: any) => row.migration_name)
    );

    const dirs = fs
      .readdirSync(MIGRATIONS_DIR)
      .filter((name) =>
        fs.existsSync(path.join(MIGRATIONS_DIR, name, 'migration.sql'))
      )
      .sort();
    let count = 0;
    for (const name of dirs) {
      if (applied.has(name)) {
        continue;
      }
      const sql = fs.readFileSync(
        path.join(MIGRATIONS_DIR, name, 'migration.sql'),
        'utf-8'
      );
      log(`applying migration ${name}`);
      await client.query('BEGIN');
      try {
        // Simple query protocol: the whole file, comments and $$-blocks
        // included, in one round trip.
        await client.query(sql);
        await client.query(
          `INSERT INTO "_prisma"."_prisma_migrations"
             ("id", "checksum", "finished_at", "migration_name", "applied_steps_count")
           VALUES ('${randomUUID()}', '${migrationChecksum(sql)}', now(), '${name}', 1)`
        );
        await client.query('COMMIT');
        count += 1;
      } catch (error) {
        await client.query('ROLLBACK');
        throw new Error(`migration ${name} failed: ${String(error)}`);
      }
    }
    log(`migrations up to date (${count} applied this run)`);
  } finally {
    await client.end();
  }
}

function persistentSecret(): string {
  const file = path.join(APP_DATA, 'jwt-secret');
  try {
    const existing = fs.readFileSync(file, 'utf-8').trim();
    if (existing.length >= 16) {
      return existing;
    }
  } catch {
    // First run.
  }
  const secret = randomBytes(32).toString('hex');
  fs.mkdirSync(APP_DATA, { recursive: true });
  fs.writeFileSync(file, secret, { mode: 0o600 });
  return secret;
}

/** A PostgreSQL still listening from an earlier run (a reloaded backend, or a
 * crash the runtime could not clean up) is reused instead of starting a
 * second one, which would fail on the data directory lock. */
async function postgresResponding() {
  try {
    const client = await makeClient('postgres');
    await client.end();
    return true;
  } catch {
    return false;
  }
}

/** The app's own HTTP test endpoint (see assets/test-endpoint.js): a small
 * server on 127.0.0.1 the built-in uptime monitor can poll. A Dopame backend
 * does not listen on TCP itself, so this child is what gives "监控一个 HTTP
 * 接口" a real target. A busy preferred port falls back to one the system
 * picks; TIANJI_TEST_ENDPOINT carries the result to the server. */
async function startTestEndpoint() {
  const script = path.join(ASSETS_DIR, 'test-endpoint.js');
  if (!fs.existsSync(script)) {
    log(`warn: test endpoint script missing at ${script}`);
    return;
  }
  const preferred = Number(process.env.TIANJI_TEST_ENDPOINT_PORT) || 37871;
  for (const requested of [preferred, 0]) {
    const child = spawn(process.execPath, [script, String(requested)], {
      env: process.env,
      stdio: ['ignore', 'pipe', 'inherit'],
      windowsHide: true,
    });
    const port = await new Promise<number>(async (resolve) => {
      let buffer = '';
      const timer = setTimeout(() => resolve(0), 8000);
      child.stdout?.setEncoding('utf8');
      child.stdout?.on('data', (chunk: string) => {
        buffer += chunk;
        const match = /PORT (\d+)/.exec(buffer);
        if (match) {
          clearTimeout(timer);
          resolve(Number(match[1]));
        }
      });
      child.on('error', () => {
        clearTimeout(timer);
        resolve(0);
      });
      child.on('exit', () => {
        clearTimeout(timer);
        resolve(0);
      });
    });
    if (port > 0) {
      const url = `http://127.0.0.1:${port}/health`;
      process.env.TIANJI_TEST_ENDPOINT = url;
      log(`HTTP test endpoint listening on ${url}`);
      return;
    }
    log(`test endpoint did not start on port ${requested || 'any'}`);
  }
}

function prismaEngineName(): string {
  if (process.env.TIANJI_PRISMA_ENGINE) {
    return process.env.TIANJI_PRISMA_ENGINE;
  }
  return path.join(
    VENDOR_ROOT,
    'prisma-engine',
    IS_WIN
      ? 'query_engine-windows.dll.node'
      : 'libquery_engine-debian-openssl-3.0.x.so.node'
  );
}

async function main() {
  fs.mkdirSync(PG_TMP, { recursive: true });
  fs.mkdirSync(SOCKETS_DIR, { recursive: true });

  // The web build ships as the app's own web root (`public` in
  // acde.config.jsonc, copied to `web/` beside `backend/`): that is where the
  // runtime loads module scripts from. In the project it is assets/web.
  const packageWeb = path.resolve(BACKEND_ROOT, '..', 'web');
  const webDir = fs.existsSync(path.join(packageWeb, 'index.html'))
    ? packageWeb
    : path.join(ASSETS_DIR, 'web');

  // A PostgreSQL still listening (a reloaded backend, or one the runtime could
  // not clean up) is reused: a second one would fail on the data directory
  // lock. On Windows this is also how local development runs against a normal
  // PostgreSQL install instead of the bundled Linux build.
  const reuse = await postgresResponding();
  if (reuse) {
    log(`reusing the PostgreSQL already listening on port ${PG_PORT}`);
  } else {
    const root = pgDir();
    if (!fs.existsSync(path.join(root, 'bin'))) {
      throw new Error(
        `Bundled PostgreSQL not found at ${root}, and nothing is listening on port ${PG_PORT}` +
          (IS_WIN ? ' (Windows dev: see README, "Local development")' : '')
      );
    }
    hydratePgSymlinks(root);
    ensureExecutable(root);
    await initdb(root);
    startPostgres(root);
    await waitForPostgres(60_000);
  }
  await ensureDatabase();
  await applyMigrations();

  await startTestEndpoint();

  // Same connection-string shape as upstream, with the socket dir as the
  // `host` parameter (libpq semantics; the URL host part stays `localhost`
  // because Prisma's URL validator rejects an empty host).
  const databaseUrl = IS_WIN
    ? `postgresql://${PG_USER}@127.0.0.1:${PG_PORT}/${PG_DB}?connection_limit=20&pool_timeout=20&connect_timeout=15`
    : `postgresql://${PG_USER}@localhost/${PG_DB}?host=${SOCKETS_DIR}&connection_limit=20&pool_timeout=20&connect_timeout=15`;

  const engineName = prismaEngineName();
  if (!fs.existsSync(engineName)) {
    log(`warn: Prisma query engine not found at ${engineName}`);
  }

  const jwtSecret = persistentSecret();

  process.env.DATABASE_URL = databaseUrl;
  process.env.PRISMA_QUERY_ENGINE_LIBRARY = engineName;
  process.env.JWT_SECRET = jwtSecret;
  process.env.AUTH_SECRET = jwtSecret;
  process.env.ALLOW_REGISTER = process.env.ALLOW_REGISTER ?? 'true';
  process.env.ALLOW_OPENAPI = 'true';
  // The packaged app is single-user on the user's own machine: monitors may
  // watch loopback and LAN services (including the app's own /health).
  process.env.ALLOW_PRIVATE_NETWORK_REQUESTS = 'true';
  process.env.DISABLE_ANONYMOUS_TELEMETRY = 'true';
  process.env.TIANJI_ASSETS_DIR = ASSETS_DIR;
  process.env.TIANJI_WEB_DIR = webDir;
  process.env.TIANJI_DISABLE_UDP = 'true';
  process.env.NODE_ENV = 'production';
  process.env.PORT = String(APP_PORT);

  log(`starting tianji server (data dir ${APP_DATA}, port ${APP_PORT})`);
  await import('../server-src/main.js');
}

main().catch((error) => {
  console.error('[tianji-port] failed to start:', error);
  process.exit(1);
});
