import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

let server;

async function waitForServer(timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}`);
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error("Timeout aguardando o servidor subir");
}

export async function setup({ provide }) {
  const build = spawnSync(process.execPath, [nextBin, "build"], {
    stdio: "inherit",
  });
  if (build.status !== 0) throw new Error("next build falhou");

  server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    stdio: "inherit",
  });

  await waitForServer();
  provide("baseUrl", BASE_URL);
}

export async function teardown() {
  if (!server || server.exitCode !== null) return;

  const exited = new Promise((resolve) => server.once("exit", resolve));
  server.kill("SIGTERM");
  const timer = setTimeout(() => server.kill("SIGKILL"), 5_000);
  await exited;
  clearTimeout(timer);
}
