import test from "node:test";
import assert from "node:assert/strict";
import { isValidPlaylistSize, maxPlaylistSize } from "../src/helpers/PlaylistSize.ts";

test("playlist size accepts whole numbers from 1 through 100", () => {
  assert.equal(maxPlaylistSize, 100);
  for (const value of ["1", "20", "100"]) assert.equal(isValidPlaylistSize(value), true);
  for (const value of ["", " ", "0", "-1", "1.5", "101", "Infinity", "abc"]) {
    assert.equal(isValidPlaylistSize(value), false);
  }
});
