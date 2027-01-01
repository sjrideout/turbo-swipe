// Starts the real lobby server on this computer, the way Cloudflare runs it. Needs Node 22.19 or newer.
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { resolve } from 'node:path';

const DIR = resolve(import.meta.dirname, '../server/cloudflare');
const WRANGLER = resolve(import.meta.dirname, '../node_modules/wrangler/bin/wrangler.js');

const freePort = () => new Promise(done => {
  const s = createServer().listen(0, () => { const { port } = s.address(); s.close(() => done(port)); });
});

export async function startWorker(dataDir) {
  const [port, inspector] = [await freePort(), await freePort()];
  const child = spawn(process.execPath, [WRANGLER, 'dev', '--port', port, '--inspector-port', inspector, '--persist-to', dataDir, '--log-level', 'error'].map(String), {
    cwd: DIR, detached: true, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: '1' }
  });
  const gone = new Promise(done => child.once('exit', done));
  const url = `http://localhost:${port}`;
  const signal = name => { try { process.kill(-child.pid, name); } catch { /* already gone */ } };
  // Wrangler sometimes gets stuck while closing, so it only gets a few seconds
  const stop = async () => {
    signal('SIGTERM');
    await Promise.race([gone, new Promise(r => setTimeout(r, 5000))]);
    signal('SIGKILL');
  };
  for (let i = 0; i < 120 && child.exitCode === null; i++) {
    if (await fetch(url + '/health', { signal: AbortSignal.timeout(2000) }).then(r => r.ok, () => false)) return { url, stop };
    await new Promise(r => setTimeout(r, 250));
  }
  await stop();
  throw new Error('the lobby server did not start');
}
