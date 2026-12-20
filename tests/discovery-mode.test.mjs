import test from "node:test";
import assert from "node:assert/strict";
import {
  defaultDiscoveryMode,
  discoveryModes,
  discoveryNotice,
} from "../src/helpers/DiscoveryMode.ts";
import { buildPlaylistRequest } from "../src/helpers/PlaylistRequest.ts";
import { toggleGenre } from "../src/helpers/GenreSelection.ts";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

test("discovery defaults to Familiar and offers all three modes", () => {
  assert.equal(defaultDiscoveryMode, "Familiar");
  assert.deepEqual(discoveryModes.map(({ value }) => value), [
    "Familiar", "Mixed", "Discovery",
  ]);
  assert.ok(discoveryModes.every(({ description }) => description.length > 0));
});

test("switching modes and changing other filters preserves independent selections", () => {
  const jazz = { name: "jazz", styles: ["smooth jazz"] };
  const selection = toggleGenre({}, jazz, true);
  const details = { playlistName: "Jazz", size: 20, isPrivate: true };
  for (const { value: discoveryMode } of discoveryModes) {
    const request = buildPlaylistRequest(
      details, { discoveryMode, popularity: "Balanced", timeRange: "all" },
      [jazz], selection,
    );
    assert.deepEqual(JSON.parse(JSON.stringify(request)).filter, {
      genres: ["jazz"], styles: [], discoveryMode, popularity: "Balanced", timeRange: "all",
    });
    const changed = buildPlaylistRequest(
      details, { discoveryMode, popularity: "Popular", timeRange: "short" }, [jazz], {},
    );
    assert.equal(changed.filter.discoveryMode, discoveryMode);
    assert.deepEqual(changed.filter.genres, []);
  }
});

test("discovery notice appears only when the response reports discovered artists", () => {
  assert.equal(discoveryNotice(true), "Your playlist includes artists outside your top artists.");
  assert.equal(discoveryNotice(false), null);
});

test("the selector reflects each mode and the playlist renders the notice conditionally", async () => {
  const server = await createServer({
    configFile: false,
    logLevel: "silent",
    server: { middlewareMode: true },
    appType: "custom",
    optimizeDeps: { noDiscovery: true, include: [] },
    oxc: { jsx: { runtime: "automatic" } },
  });
  try {
    const { DiscoveryModeSelector } = await server.ssrLoadModule(
      "/src/components/DiscoveryModeSelector.tsx",
    );
    for (const { value } of discoveryModes) {
      const html = renderToStaticMarkup(createElement(DiscoveryModeSelector, {
        value, onChange: () => {}, disabled: false,
      }));
      const buttons = html.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) ?? [];
      assert.equal(buttons.length, 3);
      assert.equal(buttons.filter((button) => button.includes('aria-pressed="true"')).length, 1);
      assert.ok(buttons.some((button) => button.includes(value) && button.includes('aria-pressed="true"')));
      assert.ok(html.includes(discoveryModes.find((mode) => mode.value === value).description));
    }
    const { Playlist } = await server.ssrLoadModule("/src/components/Playlist.tsx");
    for (const includesDiscoveredArtists of [true, false]) {
      const html = renderToStaticMarkup(createElement(Playlist, {
        playlist: { id: "playlist", name: "Playlist", tracks: [], includesDiscoveredArtists },
      }));
      assert.equal(html.includes(discoveryNotice(true)), includesDiscoveredArtists);
    }
  } finally {
    await server.close();
  }
});
