import { Box, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import { ArtistList } from "../components/ArtistList";
import Header from "../components/Header";

const timeRanges = ["long", "medium", "short"];

export const UserTopArtists = () => {
  const [tabIndex, setTabIndex] = useState(0);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  return (
    <Box>
      <Header
        eyebrow="Spotify insights"
        title="My top artists"
        description="Explore your most-listened-to artists across different time ranges."
      />
      <Box className="surface-panel">
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
          <Tabs
            value={tabIndex}
            onChange={handleChange}
            aria-label="Artist time range"
          >
            {timeRanges.map((timeRange, index) => (
              <Tab
                key={`tab-${index}`}
                label={`${timeRange[0].toUpperCase()}${timeRange.slice(1)} term`}
              />
            ))}
          </Tabs>
        </Box>
        {timeRanges.map((timeRange, index) => (
          <ArtistList
            key={index}
            timeRange={timeRange}
            isVisible={tabIndex === index}
          />
        ))}
      </Box>
    </Box>
  );
};
