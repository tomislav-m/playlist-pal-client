import test from "node:test";
import assert from "node:assert/strict";
import {
  defaultListeningPeriod,
  listeningPeriods,
} from "../src/helpers/ListeningPeriod.ts";
import { buildPlaylistRequest } from "../src/helpers/PlaylistRequest.ts";
import { toggleGenre } from "../src/helpers/GenreSelection.ts";

test("listening period defaults to All time and maps each label to its API value", () => {
  assert.equal(defaultListeningPeriod, "all");
  assert.deepEqual(
    listeningPeriods.map(({ label, value }) => [label, value]),
    [
      ["All time", "all"],
      ["Recent", "short"],
      ["Medium term", "medium"],
      ["Long term", "long"],
    ],
  );
});

test("each listening period is sent independently of genre and popularity", () => {
  const rock = { name: "rock", styles: ["classic rock"] };
  const selection = toggleGenre({}, rock, true);
  const details = { playlistName: "My Playlist", size: 20, isPrivate: false };
  for (const { value } of listeningPeriods) {
    const request = buildPlaylistRequest(
      details,
      { timeRange: value, popularity: "Balanced", discoveryMode: "Familiar" },
      [rock],
      selection,
    );
    assert.deepEqual(request.filter, {
      discoveryMode: "Familiar",
      genres: ["rock"],
      styles: [],
      popularity: "Balanced",
      timeRange: value,
    });
    const changed = buildPlaylistRequest(
      details,
      { timeRange: value, popularity: "Popular", discoveryMode: "Familiar" },
      [rock],
      {},
    );
    assert.equal(changed.filter.timeRange, value);
    assert.deepEqual(changed.filter.genres, []);
  }
});
