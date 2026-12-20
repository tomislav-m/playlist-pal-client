import { useId } from "react";
import { Box, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import { discoveryModes } from "../helpers/DiscoveryMode";
import type { DiscoveryMode } from "../types/GeneratePlaylist";

interface DiscoveryModeSelectorProps {
  value: DiscoveryMode;
  onChange: (value: DiscoveryMode) => void;
  disabled: boolean;
}

export function DiscoveryModeSelector({
  value,
  onChange,
  disabled,
}: DiscoveryModeSelectorProps) {
  const id = useId();
  return (
    <Box sx={{ width: "100%" }}>
      <Typography id={`${id}-label`} component="h3" variant="h6" sx={{ mb: 1 }}>
        Discovery mode
      </Typography>
      <ToggleButtonGroup
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-description`}
        exclusive
        value={value}
        onChange={(_, selected: DiscoveryMode | null) => {
          if (selected) onChange(selected);
        }}
        disabled={disabled}
        size="small"
      >
        {discoveryModes.map((mode) => (
          <ToggleButton
            key={mode.value}
            value={mode.value}
            sx={{ px: { xs: 1.5, sm: 2.5 }, textTransform: "none" }}
          >
            {mode.value}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <Typography
        id={`${id}-description`}
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1 }}
      >
        {discoveryModes.find((mode) => mode.value === value)?.description}
      </Typography>
    </Box>
  );
}
