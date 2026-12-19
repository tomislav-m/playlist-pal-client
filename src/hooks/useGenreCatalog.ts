import { useEffect, useState } from "react";
import request, { HttpMethod } from "../api/requests";
import type { Genre } from "../types/GeneratePlaylist";

type CatalogResult = {
  token: string;
  attempt: number;
  catalog?: Genre[];
  error?: boolean;
};

export function useGenreCatalog(token: string | null) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<CatalogResult>();

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    request<Genre[]>(
      "genres",
      HttpMethod.GET,
      token,
      undefined,
      controller.signal,
    )
      .then((catalog) => {
        if (
          !Array.isArray(catalog) ||
          !catalog.every(
            (genre) =>
              typeof genre?.name === "string" &&
              Array.isArray(genre.styles) &&
              genre.styles.every((style) => typeof style === "string"),
          )
        )
          throw new Error("Invalid genre catalog");
        if (!controller.signal.aborted) setResult({ token, attempt, catalog });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setResult({ token, attempt, error: true });
      });
    return () => controller.abort();
  }, [token, attempt]);

  const current =
    result?.token === token && result.attempt === attempt ? result : undefined;
  return {
    catalog: current?.catalog,
    error: !!current?.error,
    loading: !!token && !current,
    retry: () => setAttempt((value) => value + 1),
  };
}
