import type { TimeRange } from "../types/GeneratePlaylist.ts";

export const defaultListeningPeriod: TimeRange = "all";

export const listeningPeriods: {
  value: TimeRange;
  label: string;
  description: string;
}[] = [
  {
    value: "all",
    label: "All time",
    description: "Mix artists from all listening periods.",
  },
  {
    value: "short",
    label: "Recent",
    description: "Artists favored in the past 4 weeks.",
  },
  {
    value: "medium",
    label: "Medium term",
    description: "Artists favored over roughly 6 months.",
  },
  {
    value: "long",
    label: "Long term",
    description: "Artists favored over roughly a year.",
  },
];
