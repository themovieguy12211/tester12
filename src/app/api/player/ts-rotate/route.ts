import { NextRequest, NextResponse } from "next/server";
import { getWorkerProxyBase } from "@/server/workerProxy";

/**
 * ─── PROXY ROTATION ENDPOINT ─────────────────────────────────────────────────
 * Routes .ts segment requests to the current CF Worker batch
 * CF Worker handles per-segment rotation internally via M3U8 rewrite
 */

export const dynamic = "force-dynamic";

export const GET = async (request: NextRequest) => {
  const { searchParams } = request.nextUrl;
  
  let tsUrl = searchParams.get("url");
  
  if (!tsUrl) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  // Ensure tsUrl is absolute
  if (!tsUrl.startsWith('http')) {
    tsUrl = `https://example.com${tsUrl.startsWith('/') ? '' : '/'}${tsUrl}`;
  }

  const workerBase = await getWorkerProxyBase();
  const params = new URLSearchParams({
    url: tsUrl,
    headers: searchParams.get("headers") || JSON.stringify({}),
  });
  const key = process.env.PLAYER_PROXY_WORKER_KEY?.trim();
  if (key) params.set("k", key);

  return NextResponse.redirect(`${workerBase}/ts-proxy?${params.toString()}`, { status: 307 });
};
