import assert from "node:assert/strict";
import { test } from "node:test";
import { parseVidSrcPlayerMessage, parseVumetoPlayerMessage } from "./embedPlayerMessages.ts";

test("parses VidSrc progress, pause, and completion messages", () => {
  const message = {
    type: "PLAYER_EVENT",
    data: {
      player_info: { tmdb: 1399, mediaType: "tv", season: 1, episode: 2 },
      player_progress: 600,
      player_duration: 1200,
    },
  };

  assert.equal(
    parseVidSrcPlayerMessage({ ...message, data: { ...message.data, player_status: "playing" } })
      .event,
    "timeupdate",
  );
  assert.deepEqual(
    parseVidSrcPlayerMessage({ ...message, data: { ...message.data, player_status: "paused" } }),
    {
      event: "pause",
      currentTime: 600,
      duration: 1200,
      mediaId: 1399,
      mediaType: "tv",
      season: 1,
      episode: 2,
    },
  );
  assert.equal(
    parseVidSrcPlayerMessage({ ...message, data: { ...message.data, player_status: "completed" } })
      .event,
    "ended",
  );
  assert.equal(
    parseVidSrcPlayerMessage({ ...message, data: { ...message.data, player_status: "unknown" } }),
    null,
  );
});

test("parses Vumeto progress and completion messages", () => {
  const message = {
    type: "gaia:playback-progress",
    payload: {
      type: "movie",
      id: "786892",
      currentTime: 300,
      duration: 7200,
      completed: false,
    },
  };

  assert.equal(parseVumetoPlayerMessage(message).event, "timeupdate");
  assert.equal(
    parseVumetoPlayerMessage({ ...message, payload: { ...message.payload, completed: true } })
      .event,
    "ended",
  );
  assert.equal(
    parseVumetoPlayerMessage({ ...message, payload: { ...message.payload, type: "anime" } }),
    null,
  );
});
