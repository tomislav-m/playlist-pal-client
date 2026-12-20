import type { GeneratePlaylist, Genre } from "../types/GeneratePlaylist.ts";
import { serializeGenres, type GenreSelection } from "./GenreSelection.ts";

export function buildPlaylistRequest(
  details: Omit<GeneratePlaylist, "filter">,
  preferences: Pick<GeneratePlaylist["filter"], "discoveryMode" | "popularity" | "timeRange">,
  catalog: Genre[],
  selection: GenreSelection,
): GeneratePlaylist {
  return {
    ...details,
    filter: { ...serializeGenres(catalog, selection), ...preferences },
  };
}
