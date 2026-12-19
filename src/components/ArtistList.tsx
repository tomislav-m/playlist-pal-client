import { useEffect, useState } from "react";
import request, { HttpMethod } from "../api/requests";
import { ArtistSimple } from "../types/ArtistSimple";
import {
  Avatar,
  Box,
  CircularProgress,
  Grid,
  Typography,
} from "@mui/material";
import { useSpotifyAuth } from "../auth/useSpotifyAuth";

type ArtistListProps = {
  timeRange: string;
  isVisible: boolean;
};

export const ArtistList = ({ timeRange, isVisible }: ArtistListProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [artists, setArtists] = useState<ArtistSimple[]>([]);

  const { accessToken } = useSpotifyAuth();

  useEffect(() => {
    if (!accessToken) return;
    setIsLoading(true);

    request<ArtistSimple[]>(
      "artist/user-top?timeRange=" + timeRange,
      HttpMethod.GET,
      accessToken,
    )
      .then((artists) => {
        setArtists(artists);
      })
      .finally(() => setIsLoading(false));
  }, [timeRange, accessToken]);

  return (
    isVisible && (
      <Box sx={{ p: 2 }}>
        {isLoading ? (
          <CircularProgress />
        ) : (
          <>
            {artists.map((artist) => (
              <Grid container spacing={0} sx={{ p: 1 }} key={artist.name}>
                <Grid size={6} sx={{ justifyContent: "flex-end" }}>
                  <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Avatar
                      src={artist.imageUrl}
                      alt={artist.name}
                      sx={{ mr: 2 }}
                    />
                  </Box>
                </Grid>
                <Grid size={6} sx={{ alignContent: "center", textAlign: "left" }}>
                  <Typography>{artist.name}</Typography>
                </Grid>
              </Grid>
            ))}
          </>
        )}
      </Box>
    )
  );
};
