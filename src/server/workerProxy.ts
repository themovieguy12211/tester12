const DEFAULT_WORKER_PROXY = "https://cdn.piracy.cloud";
const CACHE_TTL_MS = 60_000;
const RETRY_AFTER_MS = 10_000;

type WorkerCache = { urls: string[]; at: number };

let cache: WorkerCache | null = null;
let inflight: Promise<void> | null = null;
let lastAttempt = 0;

const normalize = (base: string) => base.trim().replace(/\/+$/, "");

async function refresh(manager: string): Promise<void> {
  const key = process.env.PLAYER_PROXY_WORKER_KEY?.trim();
  try {
    const res = await fetch(`${manager}/current`, {
      headers: key ? { "x-proxy-key": key } : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return;
    const data = (await res.json()) as { urls?: unknown };
    const urls = Array.isArray(data.urls)
      ? data.urls
          .filter((u): u is string => typeof u === "string" && u.startsWith("https://"))
          .map(normalize)
      : [];
    if (urls.length > 0) cache = { urls, at: Date.now() };
  } catch {
    // Keep serving the last good list; the manager will be retried later.
  }
}

/**
 * Base URL for the player proxy. Resolution order:
 *   1. PLAYER_PROXY_URL          - explicit pin (manual override / rollback)
 *   2. PLAYER_PROXY_MANAGER_URL  - current rotated batch from the control worker
 *   3. NEXT_PUBLIC_PLAYER_PROXY_URL / CDN default
 */
export async function getWorkerProxyBase(): Promise<string> {
  const pinned = process.env.PLAYER_PROXY_URL?.trim();
  if (pinned) return normalize(pinned);

  const manager = process.env.PLAYER_PROXY_MANAGER_URL?.trim();
  if (manager) {
    if (!cache || Date.now() - cache.at >= CACHE_TTL_MS) {
      if (!inflight && Date.now() - lastAttempt >= RETRY_AFTER_MS) {
        lastAttempt = Date.now();
        inflight = refresh(normalize(manager)).finally(() => {
          inflight = null;
        });
      }
      if (inflight) await inflight;
    }
    if (cache && cache.urls.length > 0) {
      return cache.urls[Math.floor(Math.random() * cache.urls.length)];
    }
  }

  return normalize(process.env.NEXT_PUBLIC_PLAYER_PROXY_URL || DEFAULT_WORKER_PROXY);
}
