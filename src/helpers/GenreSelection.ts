import type { Genre } from "../types/GeneratePlaylist.ts";

// Keep selections scoped to their parent so partial selections remain intact.
export type GenreSelection = Record<
  string,
  { full: boolean; styles: string[] }
>;

export function getSelection(selection: GenreSelection, name: string) {
  return Object.prototype.hasOwnProperty.call(selection, name)
    ? selection[name]
    : undefined;
}

export function toggleGenre(
  selection: GenreSelection,
  genre: Genre,
  checked: boolean,
): GenreSelection {
  const next = { ...selection };
  if (checked) next[genre.name] = { full: true, styles: [...genre.styles] };
  else delete next[genre.name];
  return next;
}

export function toggleStyle(
  selection: GenreSelection,
  genre: Genre,
  style: string,
  checked: boolean,
): GenreSelection {
  const selected = new Set(getSelection(selection, genre.name)?.styles ?? []);
  if (checked) selected.add(style);
  else selected.delete(style);
  if (selected.size === 0) return toggleGenre(selection, genre, false);
  return {
    ...selection,
    [genre.name]: {
      full: genre.styles.every((item) => selected.has(item)),
      styles: genre.styles.filter((item) => selected.has(item)),
    },
  };
}

export function serializeGenres(catalog: Genre[], selection: GenreSelection) {
  const genres = catalog.filter(
    (genre) => getSelection(selection, genre.name)?.full,
  );
  const covered = new Set(genres.flatMap((genre) => genre.styles));
  const styles = new Set<string>();
  for (const genre of catalog) {
    const selected = getSelection(selection, genre.name);
    if (selected && !selected.full) {
      for (const style of selected.styles) {
        if (!covered.has(style)) styles.add(style);
      }
    }
  }
  return { genres: genres.map((genre) => genre.name), styles: [...styles] };
}
