import { Alert, Button, Typography } from "@mui/material";
import { useSpotifyAuth } from "../auth/useSpotifyAuth";
import { BrandMark } from "../components/BrandMark";
import PlaylistGenerator from "./PlaylistGenerator";

export const Home = () => {
  const { isLoggedIn, isLoading, error, login } = useSpotifyAuth();

  if (isLoading)
    return <Typography color="text.secondary">Logging in...</Typography>;

  return (
    <>
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      {isLoggedIn ? (
        <PlaylistGenerator />
      ) : (
        <section className="welcome-panel">
          <div className="welcome-copy">
            <span className="eyebrow">Playlist generator</span>
            <Typography
              variant="h1"
              sx={{
                mt: 2,
                mb: 2,
                fontSize: { xs: "2.6rem", md: "4.5rem" },
                lineHeight: 1.05,
              }}
            >
              Your music, in playlists.
            </Typography>
            <Typography
              color="text.secondary"
              sx={{ maxWidth: 430, mb: 3, lineHeight: 1.7 }}
            >
              Connect your Spotify account to create playlists and explore your
              top artists.
            </Typography>
            <Button variant="contained" onClick={login}>
              Login with Spotify
            </Button>
          </div>
          <div className="record-art" aria-hidden="true">
            <span className="record-label">
              <BrandMark />
            </span>
          </div>
        </section>
      )}
    </>
  );
};
