import test from "node:test";
import assert from "node:assert/strict";
import {
  toggleGenre,
  toggleStyle,
  serializeGenres,
} from "../src/helpers/GenreSelection.ts";
import { buildPlaylistRequest } from "../src/helpers/PlaylistRequest.ts";

const rock = {
  name: "rock",
  styles: ["classic rock", "hard rock", "indie rock"],
};
const electronic = { name: "electronic", styles: ["house", "techno"] };
const catalog = [rock, electronic];

test("selecting a parent selects all styles and serializes only the genre", () => {
  const selection = toggleGenre({}, rock, true);
  assert.deepEqual(selection.rock, { full: true, styles: rock.styles });
  assert.deepEqual(serializeGenres(catalog, selection), {
    genres: ["rock"],
    styles: [],
  });
});

test("deselecting a child makes its parent partial and preserves the other styles", () => {
  const selection = toggleStyle(
    toggleGenre({}, rock, true),
    rock,
    "hard rock",
    false,
  );
  assert.deepEqual(selection.rock, {
    full: false,
    styles: ["classic rock", "indie rock"],
  });
  assert.deepEqual(serializeGenres(catalog, selection), {
    genres: [],
    styles: ["classic rock", "indie rock"],
  });
  const restored = toggleStyle(selection, rock, "hard rock", true);
  assert.equal(restored.rock.full, true);
  assert.deepEqual(serializeGenres(catalog, restored), {
    genres: ["rock"],
    styles: [],
  });
});

test("clearing selections and deselecting the last child produce empty arrays", () => {
  const selection = toggleStyle({}, electronic, "house", true);
  assert.deepEqual(serializeGenres(catalog, {}), { genres: [], styles: [] });
  assert.deepEqual(toggleStyle(selection, electronic, "house", false), {});
  assert.deepEqual(toggleGenre(selection, electronic, false), {});
});

test("request serialization mixes full genres and individual styles without redundancy", () => {
  const selection = toggleStyle(
    toggleGenre({}, rock, true),
    electronic,
    "house",
    true,
  );
  assert.deepEqual(serializeGenres(catalog, selection), {
    genres: ["rock"],
    styles: ["house"],
  });
  const shared = { name: "other", styles: ["classic rock", "ambient"] };
  const withShared = toggleStyle(selection, shared, "classic rock", true);
  assert.deepEqual(serializeGenres([...catalog, shared], withShared), {
    genres: ["rock"],
    styles: ["house"],
  });
});

test("selecting every child selects the parent, including single-style genres", () => {
  const single = { name: "single", styles: ["one"] };
  assert.equal(toggleStyle({}, single, "one", true).single.full, true);
  const selection = rock.styles.reduce(
    (state, style) => toggleStyle(state, rock, style, true),
    {},
  );
  assert.equal(selection.rock.full, true);
});

test("the complete request keeps playlist options in their expected locations", () => {
  const selection = toggleStyle(
    toggleGenre({}, rock, true),
    electronic,
    "house",
    true,
  );
  const details = { playlistName: "My Playlist", size: 20, isPrivate: false };
  const preferences = { discoveryMode: "Familiar", popularity: "Balanced", timeRange: "medium" };
  assert.deepEqual(
    buildPlaylistRequest(details, preferences, catalog, selection),
    {
      ...details,
      filter: { genres: ["rock"], styles: ["house"], ...preferences },
    },
  );
  assert.deepEqual(
    buildPlaylistRequest(details, preferences, catalog, {}).filter,
    {
      genres: [],
      styles: [],
      ...preferences,
    },
  );
});
