import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  // Page colour behind every section (CssBaseline paints <body> with this).
  // Was MUI's default white, which bled through the fractional-pixel seams
  // between the dark sections on high-DPI phones as thin grey lines.
  palette: {
    background: { default: "#020617" },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
    // You can also customize specific variants if needed
    h1: {
      fontFamily: "'Poppins', sans-serif",
    },
    h2: {
      fontFamily: "'Poppins', sans-serif",
    },
    h3: {
      fontFamily: "'Poppins', sans-serif",
    },
    h4: {
      fontFamily: "'Poppins', sans-serif",
    },
    h5: {
      fontFamily: "'Poppins', sans-serif",
    },
    h6: {
      fontFamily: "'Poppins', sans-serif",
    },
    body1: {
      fontFamily: "'Poppins', sans-serif",
    },
    body2: {
      fontFamily: "'Poppins', sans-serif",
    },
    button: {
      fontFamily: "'Poppins', sans-serif",
    },
  },
});

export default theme;
