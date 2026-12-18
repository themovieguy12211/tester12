import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchIntroDbSegments, parseIntroDbSegments } from "./introDb.ts";

test("parses v4 segment arrays and skips empty or invalid timestamps", () => {
  assert.deepEqual(
    parseIntroDbSegments({
      intro: [
        { start_ms: null, end_ms: 90000 },
        { start_ms: 0, end_ms: 0 },
        { start_ms: 100000, end_ms: null },
      ],
      recap: [{ start_ms: 30000, end_ms: 60000 }],
      credits: [{ start_ms: 1200000, end_ms: null }],
      preview: [{ start_ms: 1000000, end_ms: 1100000 }],
    }),
    [
      { type: "intro", start: 0, end: 90, label: "Skip Intro" },
      { type: "recap", start: 30, end: 60, label: "Skip Recap" },
      { type: "credits", start: 1200, end: null, label: "Skip Credits" },
      { type: "preview", start: 1000, end: 1100, label: "Skip Preview" },
    ],
  );
});

test("requests v4 timestamps with episode coordinates and release duration", async () => {
  const originalFetch = globalThis.fetch;
  let requestUrl;
  globalThis.fetch = async (input) => {
    requestUrl = new URL(String(input));
    return new Response(JSON.stringify({ intro: [{ start_ms: 0, end_ms: 60000 }] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  try {
    const segments = await fetchIntroDbSegments({
      mediaId: 123,
      mediaType: "tv",
      season: 2,
      episode: 3,
      durationSeconds: 1800,
    });

    assert.equal(requestUrl.pathname, "/v4/media");
    assert.equal(requestUrl.searchParams.get("tmdb_id"), "123");
    assert.equal(requestUrl.searchParams.get("season"), "2");
    assert.equal(requestUrl.searchParams.get("episode"), "3");
    assert.equal(requestUrl.searchParams.get("mapping"), "default");
    assert.equal(requestUrl.searchParams.get("duration_ms"), "1800000");
    assert.equal(segments[0].end, 60);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
