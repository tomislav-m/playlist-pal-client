import {
  Avatar,
  Box,
  Card,
  Link,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import { PlaylistDto } from "../types/Track";
import { generateOpenSpotifyUrl } from "../helpers/SpotifyUrlHelper";
import { SpotifyObjectType } from "../types/SpotifyObjectType";
import { milisecondsToMinutesSeconds } from "../helpers/DurationHelpers";
import { discoveryNotice } from "../helpers/DiscoveryMode";

type PlaylistProps = {
  playlist: PlaylistDto;
};

export const Playlist = ({ playlist }: PlaylistProps) => (
  <Card component="section" sx={{ p: { xs: 2.5, md: 4 } }}>
    <Box sx={{ mb: 2, pb: 2, borderBottom: 1, borderColor: "divider" }}>
      <span className="eyebrow">Playlist</span>
      <Typography
        variant="h3"
        component="h2"
        sx={{ mt: 1, fontSize: { xs: "1.6rem", md: "2rem" } }}
      >
        <Link
          href={generateOpenSpotifyUrl(playlist.id, SpotifyObjectType.PLAYLIST)}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          color="inherit"
        >
          {playlist.name}
        </Link>
      </Typography>
    </Box>
    {discoveryNotice(playlist.includesDiscoveredArtists) && (
      <Typography variant="body2" color="text.secondary" role="status" sx={{ mb: 2 }}>
        {discoveryNotice(playlist.includesDiscoveredArtists)}
      </Typography>
    )}
    <List component="ol" disablePadding sx={{ listStyle: "none", m: 0 }}>
      {playlist.tracks.map((track, index) => (
        <ListItem key={track.id} className="artist-row" disablePadding>
          <Typography
            component="span"
            color="text.secondary"
            variant="body2"
            sx={{
              minWidth: "2ch",
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {index + 1}.
          </Typography>
          <Avatar
            src={track.albumCover}
            alt={track.albumTitle}
            variant="rounded"
            sx={{ width: 52, height: 52, borderRadius: 2 }}
          />
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography sx={{ fontWeight: 650 }} noWrap>
              <Link
                href={generateOpenSpotifyUrl(track.id, SpotifyObjectType.TRACK)}
                target="_blank"
                rel="noopener noreferrer"
                color="inherit"
                underline="hover"
              >
                {track.title}
              </Link>
            </Typography>
            <Typography color="text.secondary" variant="body2" noWrap>
              {track.artistName}
            </Typography>
          </Box>
          <Typography
            color="text.secondary"
            variant="body2"
            sx={{ fontVariantNumeric: "tabular-nums" }}
          >
            {milisecondsToMinutesSeconds(track.durationMs)}
          </Typography>
        </ListItem>
      ))}
    </List>
  </Card>
);
