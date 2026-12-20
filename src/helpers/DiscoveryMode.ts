import type { DiscoveryMode } from "../types/GeneratePlaylist.ts";

export const defaultDiscoveryMode: DiscoveryMode = "Familiar";

export const discoveryModes: {
  value: DiscoveryMode;
  description: string;
}[] = [
  {
    value: "Familiar",
    description: "Mostly your favorite artists, with discovery when needed.",
  },
  {
    value: "Mixed",
    description: "A balance of familiar artists and new discoveries.",
  },
  {
    value: "Discovery",
    description: "Explore artists outside your top artists.",
  },
];

export function discoveryNotice(includesDiscoveredArtists: boolean) {
  return includesDiscoveredArtists
    ? "Your playlist includes artists outside your top artists."
    : null;
}
