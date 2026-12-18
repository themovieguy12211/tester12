import assert from "node:assert/strict";
import { test } from "node:test";
import { shouldSyncPlayerHistory } from "./playerHistory.ts";

test("completed playback always saves even when its final update is within the throttle", () => {
  assert.equal(shouldSyncPlayerHistory(599, 596, true), true);
  assert.equal(shouldSyncPlayerHistory(599, 596, false), false);
  assert.equal(shouldSyncPlayerHistory(610, 600, false), true);
});
