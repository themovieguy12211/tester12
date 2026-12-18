import assert from "node:assert/strict";
import { test } from "node:test";
import { combineRecommendations, getDistinctWatchSeeds } from "./personalizedPicks.ts";

test("TV episode history produces one seed per show", () => {
  const history = [
    { media_id: 10, episode: 3 },
    { media_id: 10, episode: 2 },
    { media_id: 20, episode: 1 },
  ];

  assert.deepEqual(getDistinctWatchSeeds(history, 5), [history[0], history[2]]);
});

test("recommendations rank repeated suggestions and omit watched titles", () => {
  const first = [
    { id: 1, popularity: 1, vote_average: 5 },
    { id: 2, popularity: 100, vote_average: 9 },
    { id: 3, popularity: 10, vote_average: 7 },
  ];
  const second = [
    { id: 1, popularity: 1, vote_average: 5 },
    { id: 3, popularity: 10, vote_average: 7 },
  ];

  assert.deepEqual(combineRecommendations([first, second], new Set([3])), [first[0], first[1]]);
});
