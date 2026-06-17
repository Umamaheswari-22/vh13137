import { createTheme } from "@mui/material/styles";

// ---------------------------------------------------------------------------
// Design tokens
// Palette: deep indigo (authority / "system of record" feel) + warm amber
// reserved for a single job — marking what's new. Everything else stays calm
// so the amber actually means something when you see it.
// ---------------------------------------------------------------------------
const tokens = {
  ink: "#13153D", // near-black indigo, body text
  indigo: "#3730A9", // primary
  indigoDark: "#262874",
  indigoSoft: "#EEEDFB",
  amber: "#F59E0B", // signature accent — reserved for "new"
  amberSoft: "#FFF4DD",
  surface: "#FFFFFF",
  canvas: "#F6F6FB",
  border: "#E4E3F1",
  textSecondary: "#5C5C7A",
  success: "#1B8A5A",
  successSoft: "#E5F6EE",
  error: "#C4332B",
  errorSoft: "#FBE7E5",
  warning: "#B7791F",
  warningSoft: "#FDF1DC",
  info: "#2563A6",
  infoSoft: "#E6F0FA",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: tokens.indigo, dark: tokens.indigoDark, contrastText: "#fff" },
    secondary: { main: tokens.amber, contrastText: "#1A1300" },
    success: { main: tokens.success },
    error: { main: tokens.error },
    warning: { main: tokens.warning },
    info: { main: tokens.info },
    background: { default: tokens.canvas, paper: tokens.surface },
    text: { primary: tokens.ink, secondary: tokens.textSecondary },
    divider: tokens.border,
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h1: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h2: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h3: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Manrope", sans-serif', fontWeight: 700, letterSpacing: "-0.01em" },
    h5: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
    h6: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600, color: tokens.textSecondary },
    button: { fontWeight: 600, textTransform: "none" },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: tokens.surface,
          color: tokens.ink,
          borderBottom: `1px solid ${tokens.border}`,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, paddingInline: 16 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${tokens.border}`,
          boxShadow: "0 1px 2px rgba(19,21,61,0.04)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: { fontWeight: 600, minHeight: 56 },
      },
    },
  },
});

theme.tokens = tokens;

export default theme;
