import { createTheme } from "@mui/material/styles";

const tema = createTheme({
  palette: {
    primary: { main: "#1b2d1e", light: "#526253", dark: "#142318" },
    secondary: { main: "#c67c2a", light: "#d99b59", dark: "#2a5542" },
    success: { main: "#2a5542" },
    background: { default: "#f2eee7", paper: "#ffffff", input: "#f2f2f7" },
    text: { primary: "#111111", secondary: "#747069" },
    divider: "rgba(0, 0, 0, 0.2)",
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: '"Outfit", "Segoe UI", Roboto, Arial, sans-serif',
    brand: '"Fraunces", Georgia, serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "html, body, #app": {
          minWidth: 0,
          minHeight: "100%",
          margin: 0,
        },
        body: {
          backgroundColor: "#f2eee7",
        },
        "*": {
          boxSizing: "border-box",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 40,
          borderRadius: 6,
          fontWeight: 600,
          textTransform: "none",
        },
        containedPrimary: {
          color: "#f2eee7",
          backgroundColor: "#1b2d1e",
          "&:hover": {
            backgroundColor: "#2a5542",
          },
        },
        outlined: {
          borderColor: "rgba(0, 0, 0, 0.3)",
          backgroundColor: "#fff",
          color: "#111",
          "&:hover": {
            borderColor: "#1b2d1e",
            backgroundColor: "#f2eee7",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
        outlined: {
          borderColor: "rgba(0, 0, 0, 0.2)",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 40,
          borderRadius: 6,
          backgroundColor: "#f2f2f7",
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderWidth: 1,
            borderColor: "#1b2d1e",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#1b2d1e",
          },
        },
        notchedOutline: {
          borderColor: "rgba(0, 0, 0, 0.3)",
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          border: "1px solid rgba(0, 0, 0, 0.2)",
          borderRadius: 16,
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            fontWeight: 600,
          },
          outlined: {
            borderColor: "rgba(27, 45, 30, 0.25)",
            color: "#1b2d1e",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#f2eee7",
        },
      },
    },
    MuiTablePagination: {
      styleOverrides: {
        root: {
          color: "#747069",
        },
      },
    },
  },
});

export default tema;
