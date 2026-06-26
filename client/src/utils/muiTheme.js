import { createTheme } from "@mui/material/styles";

const muiTheme = createTheme({
  palette: {
    primary: { main: "#007AFF" },
    secondary: { main: "#5B86E5" },
  },
  typography: {
    fontFamily: '"Poppins", sans-serif',
  },
});

export default muiTheme;
