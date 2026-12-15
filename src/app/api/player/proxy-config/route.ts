import { NextResponse } from "next/server";
import { getWorkerProxyBase } from "@/server/workerProxy";

export const dynamic = "force-dynamic";

/**
 * Current proxy base for browser-side scrapers. Returns the pinned
 * PLAYER_PROXY_URL when set, otherwise a rotated worker from the manager.
 * The worker key stays server-side; /cors-forward is origin-gated, not key-gated.
 */
export async function GET() {
  const base = await getWorkerProxyBase();
  return NextResponse.json(
    { base },
    { headers: { "cache-control": "no-store", "access-control-allow-origin": "*" } },
  );
}
