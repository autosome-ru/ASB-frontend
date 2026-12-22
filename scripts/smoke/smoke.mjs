#!/usr/bin/env node
/**
 * ASB-frontend smoke-тесты — zero-dependency (Node >= 18, встроенный fetch).
 *
 * Проверяет:
 *  1. Артефакты production-сборок (dist/adastra/browser, dist/adastra/server, опц. dist/ananas).
 *  2. Живой SSR-сервер: старт, GET / → 200 text/html, серверный рендер внутри <app-root>,
 *     <title>, инлайнинг mat-icon (<svg>), ngsw-manifest.json.
 *
 * Запуск:   npm run smoke
 * Env:      SMOKE_PORT — порт временного SSR-сервера (default 4300)
 *           SMOKE_ROOT — корень сборок (default "dist")
 * Exit:     0 — все обязательные проверки пройдены, 1 — есть FAIL.
 */
import { spawn } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const ROOT = join(repoRoot, process.env.SMOKE_ROOT ?? "dist");
const PORT = Number(process.env.SMOKE_PORT ?? 4300);
const BROWSER = join(ROOT, "adastra", "browser");
const SERVER_MAIN = join(ROOT, "adastra", "server", "main.js");
const NGSW_MANIFEST = join(BROWSER, "ngsw.json");
const READY_TIMEOUT_MS = 60_000;
const POLL_INTERVAL_MS = 500;

const results = [];
function record(name, ok, detail = "", { warnOnly = false } = {}) {
  results.push({ name, ok, detail, warnOnly });
  const tag = ok ? "PASS" : warnOnly ? "WARN" : "FAIL";
  console.log(`[${tag}] ${name}${detail ? ` — ${detail}` : ""}`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function startServer() {
  const child = spawn(process.execPath, [SERVER_MAIN], {
    cwd: repoRoot,
    env: { ...process.env, PORT: String(PORT) },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let logs = "";
  child.stdout.on("data", (d) => (logs += d));
  child.stderr.on("data", (d) => (logs += d));
  child.on("exit", (code) => {
    if (code !== 0 && code !== null) logs += `\nserver exited with code ${code}`;
  });
  return { child, getLogs: () => logs.trim() };
}

async function waitForServer(url, timeoutMs, isAlive) {
  const deadline = Date.now() + timeoutMs;
  let lastError = "";
  while (Date.now() < deadline) {
    if (!isAlive()) return { ok: false, detail: `процесс сервера завершился: ${lastError}` };
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
      await res.arrayBuffer();
      if (res.status > 0) return { ok: true, detail: `status=${res.status}` };
    } catch (e) {
      lastError = String(e?.cause?.code ?? e?.message ?? e);
    }
    await sleep(POLL_INTERVAL_MS);
  }
  return { ok: false, detail: `таймаут ${timeoutMs} мс, последняя ошибка: ${lastError}` };
}

async function main() {
  // --- 1. Артефакты сборок ---
  const indexHtml = join(BROWSER, "index.html");
  record("artifact: dist/adastra/browser/index.html", existsSync(indexHtml),
    existsSync(indexHtml) ? "" : "выполните npm run build:ssr");

  let hasMainBundle = false;
  if (existsSync(BROWSER)) {
    hasMainBundle = readdirSync(BROWSER).some((f) => /^main(\.[\w-]+)?\.js$/.test(f));
  }
  record("artifact: main JS bundle", hasMainBundle);
  record("artifact: dist/adastra/server/main.js", existsSync(SERVER_MAIN),
    existsSync(SERVER_MAIN) ? "" : "выполните npm run build:ssr");

  const ananasIndex = join(ROOT, "ananas", "ananas.html");
  const ananasFallback = join(ROOT, "ananas", "index.html");
  const ananasOk = existsSync(ananasIndex) || existsSync(ananasFallback);
  record("artifact: dist/ananas (ananas.html)", ananasOk,
    ananasOk ? "" : "сборка ananas не найдена — выполните npm run build:ananas",
    { warnOnly: true });

  const fatal = results.filter((r) => !r.ok && !r.warnOnly);
  if (fatal.length) {
    console.error(`\nSmoke прерван: отсутствуют обязательные артефакты (${fatal.length}).`);
    process.exit(1);
  }

  // --- 2. Живой SSR-сервер ---
  const { child, getLogs } = startServer();
  let alive = true;
  child.on("exit", () => (alive = false));
  try {
    const base = `http://127.0.0.1:${PORT}`;
    const ready = await waitForServer(`${base}/`, READY_TIMEOUT_MS, () => alive);
    record("ssr: сервер стартует и отвечает", ready.ok,
      ready.ok ? ready.detail : `${ready.detail}; логи: ${getLogs().slice(-500)}`);

    if (ready.ok) {
      const res = await fetch(`${base}/`);
      const html = await res.text();
      const ct = res.headers.get("content-type") ?? "";
      record("ssr: GET / → 200 text/html", res.status === 200 && ct.includes("text/html"),
        `status=${res.status}, content-type=${ct}`);

      const m = html.match(/<app-root[^>]*>([\s\S]*?)<\/app-root>/);
      record("ssr: <app-root> содержит серверный рендер", !!m && m[1].trim().length > 0,
        m ? `${m[1].trim().length} символов внутри` : "<app-root> не найден или пуст");

      record("ssr: <title> присутствует", /<title>[^<]*<\/title>/.test(html));
      record("ssr: инлайнинг mat-icon (<svg> в HTML)", html.includes("<svg"),
        html.includes("<svg") ? "" : "svg не найден — проверьте ASB_SVG_ICON_LOADER");

      if (existsSync(NGSW_MANIFEST)) {
        const r2 = await fetch(`${base}/ngsw.json`);
        let validJson = false;
        try {
          JSON.parse(await r2.text());
          validJson = true;
        } catch { /* невалидный JSON */ }
        record("ssr: GET /ngsw.json → 200 + валидный JSON",
          r2.status === 200 && validJson, `status=${r2.status}`);
      } else {
        record("ssr: ngsw.json", true, "отсутствует в сборке — пропущено", { warnOnly: true });
      }
    }
  } finally {
    child.kill("SIGTERM");
    await sleep(500);
    if (alive) child.kill("SIGKILL");
  }

  // --- Итог ---
  const failed = results.filter((r) => !r.ok && !r.warnOnly);
  const warned = results.filter((r) => !r.ok && r.warnOnly);
  const passed = results.filter((r) => r.ok).length;
  console.log(`\nSmoke: ${passed} passed, ${failed.length} failed, ${warned.length} warnings`);
  process.exit(failed.length ? 1 : 0);
}

main().catch((e) => {
  console.error("Smoke script error:", e);
  process.exit(1);
});
