import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#b8f36b", contrastText: "#15210d" },
    background: { default: "#101411", paper: "#1a211c" },
    text: { primary: "#f2f5ee", secondary: "#a9b5aa" },
    divider: "#303a32",
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: 'Inter, "Segoe UI", system-ui, sans-serif',
    button: { textTransform: "none", fontWeight: 650 },
    h1: { fontWeight: 750, letterSpacing: "-0.055em" },
    h2: { fontWeight: 720, letterSpacing: "-0.045em" },
    h3: { fontWeight: 700, letterSpacing: "-0.035em" },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, minHeight: 44, paddingInline: 22 },
        contained: { boxShadow: "none" },
      },
    },
    MuiTextField: { defaultProps: { variant: "outlined", size: "small" } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 12, backgroundColor: "#151b16" },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: "1px solid #303a32",
          boxShadow: "none",
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: { textTransform: "none", fontWeight: 650, minHeight: 44 },
      },
    },
  },
});
