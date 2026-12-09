import { spawn, type ChildProcess } from 'node:child_process';

export type Server = { url: string; stop: () => Promise<void>; output: () => string };

/**
 * Starts a long-running command (an API, `vite preview`, `next start`, ...)
 * and resolves once `url` answers. Output is kept so a failing test can show it.
 */
export async function startServer(opts: {
  command: string;
  args: string[];
  cwd: string;
  url: string;
  env?: Record<string, string>;
  timeoutMs?: number;
}): Promise<Server> {
  const { command, args, cwd, url, env = {}, timeoutMs = 60_000 } = opts;
  let log = '';
  const child: ChildProcess = spawn(command, args, {
    cwd,
    env: { ...process.env, ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: process.platform !== 'win32',
    shell: process.platform === 'win32',
  });
  child.stdout?.on('data', (d) => (log += d));
  child.stderr?.on('data', (d) => (log += d));

  const stop = async () => {
    if (child.exitCode !== null || child.pid === undefined) return;
    const exited = new Promise((resolve) => child.once('exit', resolve));
    try {
      // Kill the whole process group so `npx` / `npm run` children die too.
      if (process.platform === 'win32') child.kill();
      else process.kill(-child.pid, 'SIGTERM');
    } catch {
      /* already gone */
    }
    await Promise.race([exited, new Promise((r) => setTimeout(r, 5_000))]);
  };

  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`${command} ${args.join(' ')} exited with code ${child.exitCode}\n${log}`);
    }
    try {
      const res = await fetch(url);
      if (res.status < 500) return { url, stop, output: () => log };
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  await stop();
  throw new Error(`Timed out after ${timeoutMs} ms waiting for ${url}\n${log}`);
}
