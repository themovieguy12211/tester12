import assert from "node:assert/strict";
import { test } from "node:test";
import { getMoviePlayers, getTvShowPlayers } from "./players.ts";

test("VidSrc and Vumeto embed URLs receive their documented resume parameters", () => {
  const moviePlayers = getMoviePlayers(123, 120.5);
  const tvPlayers = getTvShowPlayers(456, 2, 3, 240);
  const movieVidSrc = moviePlayers.find(({ title }) => title === "VidSrc");
  const movieVumeto = moviePlayers.find(({ title }) => title === "Vumeto");
  const tvVidSrc = tvPlayers.find(({ title }) => title === "VidSrc");
  const tvVumeto = tvPlayers.find(({ title }) => title === "Vumeto");

  assert.equal(new URL(movieVidSrc.source).searchParams.get("startAt"), "120.5");
  assert.equal(new URL(movieVumeto.source).searchParams.get("start"), "120.5");
  assert.equal(new URL(tvVidSrc.source).searchParams.get("startAt"), "240");
  assert.equal(new URL(tvVumeto.source).searchParams.get("start"), "240");
  assert.equal(movieVidSrc.resumable, true);
  assert.equal(tvVumeto.resumable, true);
});
