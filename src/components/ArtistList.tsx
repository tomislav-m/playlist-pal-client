import { useEffect, useState } from "react";
import request, { HttpMethod } from "../api/requests";
import { ArtistSimple } from "../types/ArtistSimple";
import { Avatar, Box, CircularProgress, Typography } from "@mui/material";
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
      <Box sx={{ py: 1 }}>
        {isLoading ? (
          <CircularProgress />
        ) : (
          <>
            {artists.map((artist, index) => (
              <Box className="artist-row" key={artist.name}>
                <Typography
                  color="text.secondary"
                  sx={{
                    width: 28,
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {index + 1}
                </Typography>
                <Avatar
                  src={artist.imageUrl}
                  alt={artist.name}
                  sx={{ width: 52, height: 52 }}
                />
                <Typography sx={{ fontWeight: 650 }}>{artist.name}</Typography>
              </Box>
            ))}
          </>
        )}
      </Box>
    )
  );
};
