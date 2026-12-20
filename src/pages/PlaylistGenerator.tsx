import { FC, useEffect, useRef, useState } from "react";
import {
  Alert,
  Button,
  Snackbar,
  TextField,
  AlertColor,
  Box,
  Typography,
  MenuItem,
  FormControlLabel,
  Switch,
} from "@mui/material";
import request, { HttpMethod } from "../api/requests";
import { PlaylistDto } from "../types/Track";
import { Playlist } from "../components/Playlist";
import { useSpotifyAuth } from "../auth/useSpotifyAuth";
import Header from "../components/Header";
import { Popularity, type DiscoveryMode, type TimeRange } from "../types/GeneratePlaylist";
import { DiscoveryModeSelector } from "../components/DiscoveryModeSelector";
import { defaultDiscoveryMode } from "../helpers/DiscoveryMode";
import { isValidPlaylistSize, maxPlaylistSize } from "../helpers/PlaylistSize";
import { GenreSelector } from "../components/GenreSelector";
import { useGenreCatalog } from "../hooks/useGenreCatalog";
import type { GenreSelection } from "../helpers/GenreSelection";
import { buildPlaylistRequest } from "../helpers/PlaylistRequest";
import {
  defaultListeningPeriod,
  listeningPeriods,
} from "../helpers/ListeningPeriod";

const PlaylistGenerator: FC = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [playlistName, setPlaylistName] = useState("");
  const [playlistSize, setPlaylistSize] = useState("20");
  const [popularity, setPopularity] = useState<Popularity>(Popularity.Balanced);
  const [discoveryMode, setDiscoveryMode] = useState<DiscoveryMode>(defaultDiscoveryMode);
  const [timeRange, setTimeRange] = useState<TimeRange>(defaultListeningPeriod);
  const [isPrivate, setIsPrivate] = useState(true);
  const [selection, setSelection] = useState<GenreSelection>({});
  const size = Number(playlistSize);
  const isValid =
    playlistName.trim().length > 0 &&
    isValidPlaylistSize(playlistSize);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("Success");
  const [snackbarColor, setSnackbarColor] = useState<AlertColor>("success");

  const [playlist, setPlaylist] = useState<PlaylistDto>();
  const playlistRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playlist) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    playlistRef.current?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  }, [playlist]);

  const { accessToken } = useSpotifyAuth();
  const { catalog, loading, error, retry } = useGenreCatalog(accessToken);
  const canCreate =
    isValid && !!accessToken && (!Object.keys(selection).length || !!catalog);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!accessToken || !canCreate || isCreating) return;

    const data = buildPlaylistRequest(
      { playlistName: playlistName.trim(), size, isPrivate },
      { discoveryMode, popularity, timeRange },
      catalog ?? [],
      selection,
    );

    setPlaylist(undefined);

    setIsCreating(true);

    request<PlaylistDto>("playlist", HttpMethod.POST, accessToken, data)
      .then((response: PlaylistDto) => {
        setPlaylist(response);

        setSnackbarColor("success");
        setSnackbarMessage("Success!");
      })
      .catch(() => {
        setSnackbarColor("error");
        setSnackbarMessage("Error!");
      })
      .finally(() => {
        setIsCreating(false);
        setSnackbarOpen(true);
      });
  };

  const handleClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <Header
        eyebrow="Playlist generator"
        title="Create a playlist"
        description="Choose your playlist details and music preferences."
      />
      <Box component="section" className="surface-panel" sx={{ mb: 3 }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{ fontSize: "1.25rem", mb: 2.5 }}
        >
          Playlist details
        </Typography>
        <form className="playlist-form" onSubmit={handleSubmit}>
          <Box className="playlist-fields">
            <TextField
              placeholder="Playlist title"
              label="Playlist title"
              disabled={isCreating}
              required={true}
              size="small"
              name="playlistName"
              value={playlistName}
              onChange={(event) => setPlaylistName(event.target.value)}
            />
            <TextField
              placeholder="Size"
              label="Size"
              disabled={isCreating}
              value={playlistSize}
              onChange={(event) => setPlaylistSize(event.target.value)}
              size="small"
              type="number"
              required
              slotProps={{ htmlInput: { min: 1, max: maxPlaylistSize, step: 1 } }}
              error={playlistSize.trim().length > 0 && !isValidPlaylistSize(playlistSize)}
              helperText={`1–${maxPlaylistSize} songs`}
              name="size"
            />
            <TextField
              select
              label="Popularity"
              name="popularity"
              size="small"
              disabled={isCreating}
              value={popularity}
              onChange={(event) =>
                setPopularity(event.target.value as Popularity)
              }
            >
              {Object.values(Popularity).map((value) => (
                <MenuItem key={value} value={value}>
                  {value}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              label="Listening period"
              name="timeRange"
              disabled={isCreating}
              value={timeRange}
              helperText="Choose which period of your listening preferences to draw artists from."
              slotProps={{
                select: {
                  renderValue: (value) =>
                    listeningPeriods.find((period) => period.value === value)
                      ?.label ?? String(value),
                },
              }}
              onChange={(event) =>
                setTimeRange(event.target.value as TimeRange)
              }
            >
              {listeningPeriods.map((period) => (
                <MenuItem key={period.value} value={period.value}>
                  <Box>
                    <Typography>{period.label}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {period.description}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </TextField>
            <FormControlLabel
              sx={{ minHeight: 40, m: 0 }}
              control={
                <Switch
                  checked={isPrivate}
                  disabled={isCreating}
                  onChange={(_, checked) => setIsPrivate(checked)}
                />
              }
              label="Private playlist"
            />
          </Box>
          <DiscoveryModeSelector
            value={discoveryMode}
            onChange={setDiscoveryMode}
            disabled={isCreating}
          />
          <GenreSelector
            catalog={catalog}
            loading={loading}
            error={error}
            retry={retry}
            authenticated={!!accessToken}
            selection={selection}
            onChange={setSelection}
            disabled={isCreating}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={isCreating || !canCreate}
            size="small"
            loading={isCreating}
          >
            Create
          </Button>
          <Snackbar
            open={snackbarOpen}
            autoHideDuration={5000}
            onClose={handleClose}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <Alert
              onClose={handleClose}
              severity={snackbarColor}
              sx={{ width: "100%" }}
            >
              {snackbarMessage}
            </Alert>
          </Snackbar>
        </form>
      </Box>
      {playlist && (
        <Box ref={playlistRef} sx={{ scrollMarginTop: 16 }}>
          <Playlist playlist={playlist} />
        </Box>
      )}
    </>
  );
};

export default PlaylistGenerator;
