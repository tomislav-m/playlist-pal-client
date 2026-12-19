import { Button } from "@mui/material";
import { useSpotifyAuth } from "../auth/useSpotifyAuth";

export const Logout = () => {
  const { isLoggedIn, logout } = useSpotifyAuth();

  return (
    isLoggedIn && (
      <Button color="inherit" variant="outlined" size="small" onClick={logout}>
        Logout
      </Button>
    )
  );
};
