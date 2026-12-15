#!/usr/bin/env node
/**
 * Cloudflare Worker lifecycle helper for worker.js.
 *
 * Requires env vars:
 *   CF_API_TOKEN  - API token with "Workers Scripts: Edit" (Account scope)
 *   CF_ACCOUNT_ID - Cloudflare account ID
 *
 * Optional:
 *   PROXY_KEY     - value bound to each new Worker as env.PROXY_KEY
 *   CF_SUBDOMAIN  - account workers.dev subdomain (auto-detected if omitted)
 *
 * Usage:
 *   node scripts/worker-rotate.mjs list
 *   node scripts/worker-rotate.mjs create [name]
 *   node scripts/worker-rotate.mjs delete <name> --force
 *   node scripts/worker-rotate.mjs rotate --new 12 --grace 24 [--apply]
 *
 * `rotate` creates a fresh generation, then deletes anything older than
 * --grace hours. With --new 12 --grace 24 run every 12h, you always have
 * 12-24 live workers and no broken streams. Dry run unless --apply.
 */

import { readFile } from "node:fs/promises";

const API = "https://api.cloudflare.com/client/v4";
const TOKEN = process.env.CF_API_TOKEN;
const ACCOUNT = process.env.CF_ACCOUNT_ID;
const SCRIPT_RE = /^proxy-[a-z0-9]+-[a-z0-9]{4}$/;
const PROXY_KEY = (process.env.PROXY_KEY || "").trim().replace(/^["']|["']$/g, "");

if (!TOKEN || !ACCOUNT) {
  console.error("Set CF_API_TOKEN and CF_ACCOUNT_ID first.");
  process.exit(1);
}

async function cf(path, init = {}) {
  const headers = { Authorization: `Bearer ${TOKEN}` };
  let body = init.body;
  if (body && !(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }
  const res = await fetch(`${API}/accounts/${ACCOUNT}${path}`, { ...init, headers, body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    const detail = JSON.stringify(json.errors ?? json, null, 2);
    throw new Error(`${init.method ?? "GET"} ${path} -> ${res.status}\n${detail}`);
  }
  return json.result;
}

async function subdomain() {
  if (process.env.CF_SUBDOMAIN) return process.env.CF_SUBDOMAIN;
  const r = await cf("/workers/subdomain");
  if (!r?.subdomain) throw new Error("No workers.dev subdomain on this account. Set it once in the dashboard.");
  return r.subdomain;
}

async function exists(name) {
  try {
    await cf(`/workers/scripts/${name}`);
    return true;
  } catch {
    return false;
  }
}

function newName() {
  return `proxy-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

async function create(name = newName()) {
  const code = await readFile(new URL("../worker.js", import.meta.url));

  const bindings = [];
  if (PROXY_KEY) {
    bindings.push({ type: "secret_text", name: "PROXY_KEY", text: PROXY_KEY });
  }

  const metadata = {
    main_module: "worker.js",
    compatibility_date: "2024-01-01",
    bindings,
    observability: { enabled: true },
  };

  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("worker.js", new Blob([code], { type: "application/javascript+module" }), "worker.js");

  await cf(`/workers/scripts/${name}`, { method: "PUT", body: form });
  await cf(`/workers/scripts/${name}/subdomain`, {
    method: "POST",
    body: { enabled: true, previews_enabled: false },
  });

  const url = `https://${name}.${await subdomain()}.workers.dev`;
  console.log(`created ${name}\n  ${url}`);
  return url;
}

async function remove(name) {
  await cf(`/workers/scripts/${name}?force=true`, { method: "DELETE" });
  console.log(`deleted ${name}`);
}

async function list() {
  const scripts = (await cf("/workers/scripts")) ?? [];
  return scripts
    .filter((s) => SCRIPT_RE.test(s.id))
    .sort((a, b) => new Date(b.created_on) - new Date(a.created_on));
}

async function rotate({ newCount = 12, graceHours = 24, apply = false }) {
  const scripts = await list();
  const cutoff = Date.now() - graceHours * 3600_000;
  const stale = scripts.filter((s) => new Date(s.created_on).getTime() <= cutoff);

  console.log(`new: ${newCount} | grace: ${graceHours}h | existing: ${scripts.length}`);
  for (const s of scripts) {
    const age = ((Date.now() - new Date(s.created_on)) / 3600_000).toFixed(1);
    console.log(`  ${s.id.padEnd(24)} ${age.padStart(6)}h  ${stale.includes(s) ? "DELETE" : "keep"}`);
  }

  if (!apply) {
    console.log(`\nDry run: would create ${newCount}, delete ${stale.length}. Add --apply.`);
    return;
  }

  for (const s of stale) await remove(s.id);

  const urls = [];
  for (let i = 0; i < newCount; i++) urls.push(await create());

  console.log("\nLive URLs:");
  for (const url of urls) console.log(`  ${url}`);
}

const [cmd, ...rest] = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = rest.indexOf(`--${name}`);
  return i === -1 ? fallback : rest[i + 1] ?? true;
};

try {
  if (cmd === "create") {
    await create(rest.find((a) => !a.startsWith("--")));
  } else if (cmd === "delete") {
    const name = rest.find((a) => !a.startsWith("--"));
    if (!name) throw new Error("delete needs a script name");
    await remove(name);
  } else if (cmd === "list") {
    const scripts = await list();
    const sub = await subdomain();
    for (const s of scripts) console.log(`${s.id}\t${s.created_on}\thttps://${s.id}.${sub}.workers.dev`);
    if (!scripts.length) console.log("(none)");
  } else if (cmd === "rotate") {
    await rotate({
      newCount: Number(flag("new", 12)),
      graceHours: Number(flag("grace", 24)),
      apply: rest.includes("--apply"),
    });
  } else {
    console.log("Usage: list | create [name] | delete <name> | rotate [--new N] [--grace H] [--apply]");
    process.exit(1);
  }
} catch (err) {
  console.error(err.message ?? err);
  process.exit(1);
}
