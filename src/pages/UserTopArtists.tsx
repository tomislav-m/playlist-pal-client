import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import request, { HttpMethod } from "../api/requests";
import { useSpotifyAuth } from "../auth/useSpotifyAuth";
import { ArtistList } from "../components/ArtistList";
import Header from "../components/Header";
import { ArtistSimple } from "../types/ArtistSimple";

const timeRanges = ["long", "medium", "short"];

type ArtistResult = {
  cache: Map<string, ArtistSimple[]>;
  range: string;
  error?: string;
};

export const UserTopArtists = () => {
  const { accessToken, isLoading, login } = useSpotifyAuth();
  const [tabIndex, setTabIndex] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<ArtistResult>();
  const cache = useMemo(
    () => ({ accessToken, ranges: new Map<string, ArtistSimple[]>() }),
    [accessToken],
  );
  const range = timeRanges[tabIndex];

  useEffect(() => {
    if (!cache.accessToken || cache.ranges.has(range)) return;

    const controller = new AbortController();
    request<ArtistSimple[]>(
      `artist/user-top?timeRange=${range}`,
      HttpMethod.GET,
      cache.accessToken,
      undefined,
      controller.signal,
    )
      .then((artists) => {
        if (controller.signal.aborted) return;
        cache.ranges.set(range, artists);
        setResult({ cache: cache.ranges, range });
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({
            cache: cache.ranges,
            range,
            error: "Couldn’t load your artists.",
          });
        }
      });

    return () => controller.abort();
  }, [cache, range, attempt]);

  const artists = cache.ranges.get(range);
  const error =
    result?.cache === cache.ranges && result.range === range
      ? result.error
      : undefined;

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setResult(undefined);
    setTabIndex(newValue);
  };

  const retry = () => {
    setResult(undefined);
    setAttempt((value) => value + 1);
  };

  return (
    <Box>
      <Header
        eyebrow="Spotify insights"
        title="My top artists"
        description="Explore your most-listened-to artists across different time ranges."
      />
      <Box className="surface-panel">
        {isLoading ? (
          <CircularProgress aria-label="Loading account" />
        ) : !accessToken ? (
          <>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              Log in with Spotify to see your top artists.
            </Typography>
            <Button variant="contained" onClick={login}>
              Login with Spotify
            </Button>
          </>
        ) : (
          <>
            <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
              <Tabs
                value={tabIndex}
                onChange={handleChange}
                aria-label="Artist time range"
              >
                {timeRanges.map((timeRange) => (
                  <Tab
                    key={timeRange}
                    label={`${timeRange[0].toUpperCase()}${timeRange.slice(1)} term`}
                  />
                ))}
              </Tabs>
            </Box>
            {error ? (
              <Alert
                severity="error"
                action={<Button onClick={retry}>Retry</Button>}
              >
                {error}
              </Alert>
            ) : artists ? (
              <ArtistList artists={artists} />
            ) : (
              <CircularProgress aria-label="Loading artists" />
            )}
          </>
        )}
      </Box>
    </Box>
  );
};
