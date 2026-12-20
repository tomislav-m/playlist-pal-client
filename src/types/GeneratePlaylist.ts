export enum Popularity {
  Popular = "Popular",
  Balanced = "Balanced",
  Obscure = "Obscure",
}

export type DiscoveryMode = "Familiar" | "Mixed" | "Discovery";

export type TimeRange = "all" | "short" | "medium" | "long";

export interface Genre {
  name: string;
  styles: string[];
}

export interface GeneratePlaylist {
  playlistName: string;
  size: number;
  isPrivate: boolean;
  filter: {
    discoveryMode: DiscoveryMode;
    genres: string[];
    styles: string[];
    popularity: Popularity;
    timeRange: TimeRange;
  };
}
