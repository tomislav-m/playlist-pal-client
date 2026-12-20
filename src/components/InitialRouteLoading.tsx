import { Box, CircularProgress, Typography } from "@mui/material";

export function InitialRouteLoading() {
  return (
    <Box
      role="status"
      sx={{
        minHeight: "50vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <CircularProgress size={24} />
      <Typography color="text.secondary">Loading…</Typography>
    </Box>
  );
}
