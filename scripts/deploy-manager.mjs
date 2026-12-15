#!/usr/bin/env node
/**
 * Deploys the stable proxy-manager Worker and its 12h cron.
 *
 * Requires env vars:
 *   CF_API_TOKEN   - token with Workers Scripts:Edit
 *   CF_ACCOUNT_ID  - account id
 *   PROXY_KEY      - key bound to every rotated proxy worker (required)
 *
 * Optional:
 *   MANAGER_NAME   - default "proxy-manager"
 *   PROXY_COUNT    - default 12
 *   GRACE_HOURS    - default 24
 *   ROTATE_CRON    - default "0 *\/12 * * *"
 */

import { readFile } from "node:fs/promises";

const API = "https://api.cloudflare.com/client/v4";
const TOKEN = process.env.CF_API_TOKEN;
const ACCOUNT = process.env.CF_ACCOUNT_ID;
const stripQuotes = (value = "") => value.trim().replace(/^["']|["']$/g, "");
const PROXY_KEY = stripQuotes(process.env.PROXY_KEY);
const MANAGER_NAME = process.env.MANAGER_NAME || "proxy-manager";
const PROXY_COUNT = String(process.env.PROXY_COUNT || 12);
const GRACE_HOURS = String(process.env.GRACE_HOURS || 24);
const ROTATE_CRON = process.env.ROTATE_CRON || "0 */12 * * *";

if (!TOKEN || !ACCOUNT) throw new Error("Set CF_API_TOKEN and CF_ACCOUNT_ID");
if (!PROXY_KEY) throw new Error("Set PROXY_KEY (it is bound to every rotated worker)");

async function cf(path, init = {}) {
  const headers = { Authorization: `Bearer ${TOKEN}` };
  let body = init.body;
  if (body && !(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }
  const res = await fetch(`${API}/accounts/${ACCOUNT}${path}`, { ...init, headers, body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(`${init.method || "GET"} ${path} -> ${res.status}\n${JSON.stringify(data.errors || data, null, 2)}`);
  }
  return data.result;
}

const template = await readFile(new URL("../cloudflare/proxy-manager/index.js", import.meta.url), "utf8");
const proxySource = await readFile(new URL("../worker.js", import.meta.url), "utf8");
const code = template.replace('"__INLINE_WORKER_SOURCE__"', () => JSON.stringify(proxySource));

const metadata = {
  main_module: "index.js",
  compatibility_date: "2024-01-01",
  bindings: [
    { type: "secret_text", name: "CF_API_TOKEN", text: TOKEN },
    { type: "plain_text", name: "CF_ACCOUNT_ID", text: ACCOUNT },
    { type: "secret_text", name: "PROXY_KEY", text: PROXY_KEY },
    { type: "plain_text", name: "PROXY_COUNT", text: PROXY_COUNT },
    { type: "plain_text", name: "GRACE_HOURS", text: GRACE_HOURS },
  ],
};

const form = new FormData();
form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
form.append("index.js", new Blob([code], { type: "application/javascript+module" }), "index.js");

await cf(`/workers/scripts/${MANAGER_NAME}`, { method: "PUT", body: form });
await cf(`/workers/scripts/${MANAGER_NAME}/subdomain`, {
  method: "POST",
  body: { enabled: true, previews_enabled: false },
});
await cf(`/workers/scripts/${MANAGER_NAME}/schedules`, {
  method: "PUT",
  body: [{ cron: ROTATE_CRON }],
});

const sub = (await cf("/workers/subdomain")).subdomain;
console.log(`deployed ${MANAGER_NAME}`);
console.log(`  url:    https://${MANAGER_NAME}.${sub}.workers.dev`);
console.log(`  cron:   ${ROTATE_CRON}`);
console.log(`  count:  ${PROXY_COUNT} / grace ${GRACE_HOURS}h`);
