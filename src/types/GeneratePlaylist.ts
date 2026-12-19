export enum Popularity {
  Popular = "Popular",
  Balanced = "Balanced",
  Obscure = "Obscure",
}

export interface GeneratePlaylist {
  playlistName: string;
  size: number;
  popularity: Popularity;
  filter: Record<string, never>;
}
