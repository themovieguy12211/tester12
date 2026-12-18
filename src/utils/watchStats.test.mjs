import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeWatchHistory } from "./watchStats.ts";

test("summarizeWatchHistory counts movies, shows, episodes, completions, and tracked time", () => {
  const history = [
    {
      media_id: 1,
      type: "movie",
      season: 0,
      episode: 0,
      completed: true,
      duration: 7200,
      last_position: 7200,
      title: "Movie",
      updated_at: "2026-12-10T12:00:00.000Z",
    },
    {
      media_id: 2,
      type: "tv",
      season: 1,
      episode: 1,
      completed: false,
      duration: 1800,
      last_position: 600,
      title: "Show",
      updated_at: "2026-11-10T12:00:00.000Z",
    },
    {
      media_id: 2,
      type: "tv",
      season: 1,
      episode: 2,
      completed: true,
      duration: 1800,
      last_position: 1800,
      title: "Show",
      updated_at: "2026-11-11T12:00:00.000Z",
    },
  ];

  const stats = summarizeWatchHistory(history, new Date(2026, 11, 17));
  assert.equal(stats.movieCount, 1);
  assert.equal(stats.showCount, 1);
  assert.equal(stats.episodeCount, 2);
  assert.equal(stats.completedCount, 2);
  assert.equal(stats.trackedSeconds, 9600);
  assert.equal(stats.monthlyActivity.find(({ key }) => key === "2026-11")?.count, 1);
  assert.equal(stats.monthlyActivity.find(({ key }) => key === "2026-12")?.count, 1);
});
