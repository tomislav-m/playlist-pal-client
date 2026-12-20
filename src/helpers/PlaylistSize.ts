export const maxPlaylistSize = 100;

export function isValidPlaylistSize(value: string) {
  const size = Number(value);
  return value.trim().length > 0 && Number.isSafeInteger(size) && size > 0 && size <= maxPlaylistSize;
}
