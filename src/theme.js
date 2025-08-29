// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#26667F", dark: "#124170", light: "#67C090", contrastText: "#ffffff" },
    secondary: { main: "#67C090", contrastText: "#0D1B1E" },
    background: { default: "#DDF4E7", paper: "#ffffff" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial',
  },
  components: {
    MuiAppBar: { styleOverrides: { colorPrimary: { backgroundColor: "#124170" } } },
    MuiButton: {
      defaultProps: { variant: "contained" },
      styleOverrides: { root: { textTransform: "none", borderRadius: 12 } },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: 16, boxShadow: "0 6px 24px rgba(18,65,112,0.12)" } } },
  },
});

export default theme;
