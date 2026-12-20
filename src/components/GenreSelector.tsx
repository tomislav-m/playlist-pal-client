import { useId, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import {
  getSelection,
  toggleGenre,
  toggleStyle,
  type GenreSelection,
} from "../helpers/GenreSelection";
import type { Genre } from "../types/GeneratePlaylist";

interface GenreSelectorProps {
  catalog?: Genre[];
  loading: boolean;
  error: boolean;
  retry: () => void;
  authenticated: boolean;
  selection: GenreSelection;
  onChange: (selection: GenreSelection) => void;
  disabled: boolean;
}

export function GenreSelector({
  catalog,
  loading,
  error,
  retry,
  authenticated,
  selection,
  onChange,
  disabled,
}: GenreSelectorProps) {
  const id = useId();
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const query = search.trim().toLowerCase();
  const matches = (value: string, term: string) =>
    value.toLowerCase().includes(term);

  function changeSearch(value: string) {
    setSearch(value);
    const term = value.trim().toLowerCase();
    setExpanded(
      new Set(
        term
          ? (catalog ?? [])
              .filter(
                (genre) =>
                  matches(genre.name, term) ||
                  genre.styles.some((style) => matches(style, term)),
              )
              .map((genre) => genre.name)
          : [],
      ),
    );
  }

  function toggleExpanded(name: string) {
    setExpanded((previous) => {
      const next = new Set(previous);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }

  const visible = (catalog ?? []).filter(
    (genre) =>
      !query ||
      matches(genre.name, query) ||
      genre.styles.some((style) => matches(style, query)),
  );
  const selectedGenres = (catalog ?? []).filter((genre) =>
    getSelection(selection, genre.name),
  );

  return (
    <Box
      component="section"
      aria-labelledby={`${id}-heading`}
      className="genre-selector"
    >
      <Box className="genre-heading">
        <Typography
          id={`${id}-heading`}
          component="h3"
          variant="h6"
          sx={{ width: "100%" }}
        >
          <Button
            type="button"
            fullWidth
            color="inherit"
            disableRipple
            aria-expanded={isOpen}
            aria-controls={`${id}-content`}
            onClick={() => setIsOpen((open) => !open)}
            endIcon={isOpen ? <ExpandMoreIcon /> : <ChevronRightIcon />}
            sx={{
              justifyContent: "space-between",
              border: 1,
              borderColor: "divider",
              borderRadius: 2,
              color: "text.primary",
              "&:hover": { backgroundColor: "action.hover" },
              "&.Mui-focusVisible": {
                outline: "2px solid",
                outlineColor: "primary.main",
              },
            }}
          >
            Genres &amp; styles
            {selectedGenres.length > 0 && (
              <Typography
                component="span"
                variant="body2"
                color="text.secondary"
                sx={{ ml: "auto", mr: 1 }}
              >
                {selectedGenres.length}{" "}
                {selectedGenres.length === 1 ? "group" : "groups"} selected
              </Typography>
            )}
          </Button>
        </Typography>
      </Box>
      <Box
        id={`${id}-content`}
        hidden={!isOpen}
        sx={{ display: isOpen ? "grid" : "none", gap: 1.5 }}
      >
        {isOpen && (
          <>
            <Box className="genre-heading">
              <Typography variant="body2" color="text.secondary">
                Choose any combination. Selections are optional.
              </Typography>
              <Button
                type="button"
                disabled={disabled || !selectedGenres.length}
                onClick={() => onChange({})}
              >
                Clear selections
              </Button>
            </Box>
            {loading ? (
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 2 }}
                role="status"
              >
                <CircularProgress size={20} />{" "}
                <Typography>Loading genres…</Typography>
              </Box>
            ) : error ? (
              <Alert
                severity="error"
                action={
                  <Button type="button" onClick={retry}>
                    Retry
                  </Button>
                }
              >
                Couldn’t load genres.
              </Alert>
            ) : !authenticated ? (
              <Typography color="text.secondary">
                Log in with Spotify to load genres.
              </Typography>
            ) : !catalog?.length ? (
              <Typography color="text.secondary">
                No genres are available.
              </Typography>
            ) : (
              <>
                <TextField
                  fullWidth
                  label="Search genres and styles"
                  value={search}
                  disabled={disabled}
                  onChange={(event) => changeSearch(event.target.value)}
                />
                {selectedGenres.length > 0 && (
                  <Box
                    className="genre-chips"
                    aria-label="Selected genres and styles"
                  >
                    {selectedGenres.flatMap((genre) => {
                      const selected = getSelection(selection, genre.name)!;
                      return selected.full
                        ? [
                            <Chip
                              key={JSON.stringify([genre.name])}
                              label={genre.name}
                              onDelete={
                                disabled
                                  ? undefined
                                  : () =>
                                      onChange(
                                        toggleGenre(selection, genre, false),
                                      )
                              }
                            />,
                          ]
                        : selected.styles.map((style) => (
                            <Chip
                              key={JSON.stringify([genre.name, style])}
                              label={style}
                              onDelete={
                                disabled
                                  ? undefined
                                  : () =>
                                      onChange(
                                        toggleStyle(
                                          selection,
                                          genre,
                                          style,
                                          false,
                                        ),
                                      )
                              }
                            />
                          ));
                    })}
                  </Box>
                )}
                <Box className="genre-list">
                  {visible.length === 0 && (
                    <Typography color="text.secondary" sx={{ p: 2 }}>
                      No matching genres or styles.
                    </Typography>
                  )}
                  {visible.map((genre) => {
                    const selected = getSelection(selection, genre.name);
                    const isExpanded = expanded.has(genre.name);
                    const panelId = `${id}-styles-${catalog.indexOf(genre)}`;
                    const styles =
                      !query || matches(genre.name, query)
                        ? genre.styles
                        : genre.styles.filter((style) => matches(style, query));
                    return (
                      <Box key={genre.name} className="genre-group">
                        <Box className="genre-row">
                          <Checkbox
                            checked={!!selected?.full}
                            indeterminate={!!selected && !selected.full}
                            disabled={disabled}
                            slotProps={{
                              input: {
                                "aria-label": `Select entire genre ${genre.name}`,
                                "aria-checked":
                                  selected && !selected.full
                                    ? "mixed"
                                    : !!selected?.full,
                              },
                            }}
                            onChange={(_, checked) =>
                              onChange(toggleGenre(selection, genre, checked))
                            }
                          />
                          <Typography
                            component="span"
                            sx={{ flex: 1, overflowWrap: "anywhere" }}
                          >
                            {genre.name}
                          </Typography>
                          <IconButton
                            type="button"
                            disabled={disabled}
                            aria-label={`Styles for ${genre.name}`}
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                            onClick={() => toggleExpanded(genre.name)}
                          >
                            {isExpanded ? (
                              <ExpandMoreIcon />
                            ) : (
                              <ChevronRightIcon />
                            )}
                          </IconButton>
                        </Box>
                        <Box
                          id={panelId}
                          hidden={!isExpanded}
                          className="genre-styles"
                        >
                          {isExpanded &&
                            styles.map((style) => (
                              <Box
                                component="label"
                                key={style}
                                className="genre-style"
                              >
                                <Checkbox
                                  checked={!!selected?.styles.includes(style)}
                                  disabled={disabled}
                                  onChange={(_, checked) =>
                                    onChange(
                                      toggleStyle(
                                        selection,
                                        genre,
                                        style,
                                        checked,
                                      ),
                                    )
                                  }
                                />
                                <Typography component="span" variant="body2">
                                  {style}
                                </Typography>
                              </Box>
                            ))}
                          {styles.length === 0 && (
                            <Typography variant="body2" color="text.secondary">
                              No styles available.
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </>
            )}
          </>
        )}
      </Box>
    </Box>
  );
}
