import { Avatar, Box, Typography } from "@mui/material";
import { ArtistSimple } from "../types/ArtistSimple";

export const ArtistList = ({ artists }: { artists: ArtistSimple[] }) => {
  if (artists.length === 0) {
    return (
      <Typography color="text.secondary">
        No artists found for this time range.
      </Typography>
    );
  }

  return (
    <Box sx={{ py: 1 }}>
      {artists.map((artist, index) => (
        <Box className="artist-row" key={artist.spotifyId}>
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
    </Box>
  );
};
