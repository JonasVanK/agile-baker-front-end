import { createTheme } from '@mui/material/styles';
import { nlNL } from '@mui/x-date-pickers/locales';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ffffff', // Brown for bakery theme
    },
    secondary: {
      main: '#6200EE', // Yellow for highlights
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial', // Use default fonts
  },
  nlNL, // x-date-pickers translations
});

export default theme;
