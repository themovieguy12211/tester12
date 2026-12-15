/**
 * Stable control plane for the rotated player-proxy Workers.
 *
 * scripts/deploy-manager.mjs inlines worker.js into PROXY_SOURCE before upload,
 * so this Worker can create copies of the current proxy code on a schedule.
 *
 * Endpoints (require x-proxy-key or ?key=):
 *   GET /current        -> { urls: string[] } newest batch
 *   GET /rotate?dry=1   -> rotation plan without changing anything
 *   GET /rotate         -> create PROXY_COUNT workers, delete ones older than GRACE_HOURS
 *
 * Cron: 0 *\/12 * * *  (set by the deploy script)
 */

const PROXY_SOURCE = "__INLINE_WORKER_SOURCE__";
const API = "https://api.cloudflare.com/client/v4";
const SCRIPT_RE = /^proxy-[a-z0-9]+-[a-z0-9]{4}$/;
const MAX_SCRIPTS = 200;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

async function cf(env, path, init = {}) {
  const headers = { Authorization: `Bearer ${env.CF_API_TOKEN}` };
  let body = init.body;
  if (body && !(body instanceof FormData)) {
    headers["content-type"] = "application/json";
    body = JSON.stringify(body);
  }
  const res = await fetch(`${API}/accounts/${env.CF_ACCOUNT_ID}${path}`, {
    ...init,
    headers,
    body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    throw new Error(`${init.method || "GET"} ${path} -> ${res.status} ${JSON.stringify(data.errors || data)}`);
  }
  return data.result;
}

const authorized = (req, env, url) => {
  if (!env.PROXY_KEY) return false;
  return (req.headers.get("x-proxy-key") || url.searchParams.get("key")) === env.PROXY_KEY;
};

const count = (env) => Math.max(1, Math.min(50, Number(env.PROXY_COUNT) || 12));
const graceHours = (env) => Math.max(1, Number(env.GRACE_HOURS) || 24);

async function listProxies(env) {
  const scripts = (await cf(env, "/workers/scripts")) || [];
  return scripts
    .filter((s) => SCRIPT_RE.test(s.id))
    .sort((a, b) => new Date(b.created_on) - new Date(a.created_on));
}

async function subdomain(env) {
  const r = await cf(env, "/workers/subdomain");
  if (!r?.subdomain) throw new Error("workers.dev subdomain is not configured");
  return r.subdomain;
}

async function createProxy(env) {
  const name = `proxy-${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 4)}`;
  const metadata = {
    main_module: "worker.js",
    compatibility_date: "2024-01-01",
    bindings: env.PROXY_KEY
      ? [{ type: "secret_text", name: "PROXY_KEY", text: env.PROXY_KEY }]
      : [],
  };

  const form = new FormData();
  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
  form.append("worker.js", new Blob([PROXY_SOURCE], { type: "application/javascript+module" }), "worker.js");

  await cf(env, `/workers/scripts/${name}`, { method: "PUT", body: form });
  await cf(env, `/workers/scripts/${name}/subdomain`, {
    method: "POST",
    body: { enabled: true, previews_enabled: false },
  });
  return name;
}

async function rotate(env, dry = false) {
  const existing = await listProxies(env);
  const cutoff = Date.now() - graceHours(env) * 3600_000;
  const stale = existing.filter((s) => new Date(s.created_on).getTime() <= cutoff);
  const createCount = count(env);

  const plan = {
    existing: existing.length,
    create: createCount,
    delete: stale.length,
    dry,
  };

  if (existing.length + createCount > MAX_SCRIPTS) {
    throw new Error(`refusing to create: ${existing.length} existing + ${createCount} would exceed ${MAX_SCRIPTS}`);
  }
  if (dry) return plan;

  const created = [];
  for (let i = 0; i < createCount; i++) created.push(await createProxy(env));
  for (const s of stale) {
    await cf(env, `/workers/scripts/${s.id}?force=true`, { method: "DELETE" });
  }

  const sub = await subdomain(env);
  return {
    ...plan,
    created,
    deleted: stale.map((s) => s.id),
    urls: created.map((name) => `https://${name}.${sub}.workers.dev`),
  };
}

async function currentUrls(env) {
  const scripts = await listProxies(env);
  const sub = await subdomain(env);
  return scripts.slice(0, count(env)).map((s) => `https://${s.id}.${sub}.workers.dev`);
}

export default {
  async scheduled(_event, env) {
    const result = await rotate(env);
    console.log("rotate ok", JSON.stringify({ created: result.created.length, deleted: result.deleted.length }));
  },

  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === "/current") {
      if (!authorized(req, env, url)) return json({ error: "forbidden" }, 403);
      try {
        return json({ urls: await currentUrls(env), updatedAt: new Date().toISOString() });
      } catch (e) {
        return json({ error: e instanceof Error ? e.message : String(e) }, 502);
      }
    }

    if (url.pathname === "/rotate") {
      if (!authorized(req, env, url)) return json({ error: "forbidden" }, 403);
      try {
        return json(await rotate(env, url.searchParams.get("dry") === "1"));
      } catch (e) {
        return json({ error: e instanceof Error ? e.message : String(e) }, 502);
      }
    }

    return json({ service: "proxy-manager", endpoints: ["/current", "/rotate"] });
  },
};
