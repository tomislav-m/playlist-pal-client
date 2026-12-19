import { FC, useState } from "react";
import {
  Alert,
  Button,
  Snackbar,
  TextField,
  AlertColor,
  Box,
  Typography,
  MenuItem,
} from "@mui/material";
import request, { HttpMethod } from "../api/requests";
import { PlaylistDto } from "../types/Track";
import { Playlist } from "../components/Playlist";
import { useSpotifyAuth } from "../auth/useSpotifyAuth";
import Header from "../components/Header";
import { Popularity, type GeneratePlaylist } from "../types/GeneratePlaylist";

const PlaylistGenerator: FC = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [playlistName, setPlaylistName] = useState("");
  const [playlistSize, setPlaylistSize] = useState("20");
  const [popularity, setPopularity] = useState<Popularity>(Popularity.Balanced);
  const size = Number(playlistSize);
  const isValid =
    playlistName.trim().length > 0 &&
    playlistSize.trim().length > 0 &&
    Number.isSafeInteger(size) &&
    size > 0;

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("Success");
  const [snackbarColor, setSnackbarColor] = useState<AlertColor>("success");

  const [playlist, setPlaylist] = useState<PlaylistDto>();

  const { accessToken } = useSpotifyAuth();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!accessToken || !isValid || isCreating) return;

    const data: GeneratePlaylist = {
      playlistName: playlistName.trim(),
      size,
      popularity,
      filter: {},
    };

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
        description="Choose a title, size, and popularity to generate your playlist."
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
            slotProps={{ htmlInput: { min: 1, step: 1 } }}
            name="size"
          />
          <TextField
            select
            label="Popularity"
            name="popularity"
            size="small"
            disabled={isCreating}
            value={popularity}
            onChange={(event) => setPopularity(event.target.value as Popularity)}
          >
            {Object.values(Popularity).map((value) => (
              <MenuItem key={value} value={value}>
                {value}
              </MenuItem>
            ))}
          </TextField>
          <Button
            type="submit"
            variant="contained"
            disabled={isCreating || !isValid}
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
      {playlist && <Playlist playlist={playlist} />}
    </>
  );
};

export default PlaylistGenerator;
