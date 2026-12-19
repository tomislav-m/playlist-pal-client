import { ChangeEvent, FC, useState } from "react";
import {
  Alert,
  Button,
  Snackbar,
  TextField,
  AlertColor,
  Box,
  Typography,
} from "@mui/material";
import request, { HttpMethod } from "../api/requests";
import { PlaylistDto } from "../types/Track";
import { Playlist } from "../components/Playlist";
import { useSpotifyAuth } from "../auth/useSpotifyAuth";
import Header from "../components/Header";

const PlaylistGenerator: FC = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [playlistSize, setPlaylistSize] = useState(20);
  const [isValid, setIsValid] = useState(false);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("Success");
  const [snackbarColor, setSnackbarColor] = useState<AlertColor>("success");

  const [playlist, setPlaylist] = useState<PlaylistDto>();

  const { accessToken } = useSpotifyAuth();

  const handleSizeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(event.target.value);
    if (isNaN(val) || val < 1) {
      return;
    }
    setPlaylistSize(val);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!accessToken) return;

    const data = new FormData(event.currentTarget);

    setPlaylist(undefined);

    setIsCreating(true);

    request<PlaylistDto>("playlist", HttpMethod.POST, accessToken, {
      ...Object.fromEntries(data),
      filter: {},
    })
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
        description="Choose a title and size to generate your playlist."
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
            onChange={(e) => {
              if (e.currentTarget.value.length && !isValid) {
                setIsValid(true);
              } else if (!e.currentTarget.value.length && isValid) {
                setIsValid(false);
              }
            }}
          />
          <TextField
            placeholder="Size"
            label="Size"
            disabled={isCreating}
            value={playlistSize}
            onChange={handleSizeChange}
            size="small"
            type="number"
            name="size"
          />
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
