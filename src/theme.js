import { createTheme } from '@mui/material/styles';
import { nlBE } from 'date-fns/locale';
import { setDefaultOptions } from 'date-fns';

setDefaultOptions({ locale: nlBE });

const theme = createTheme({
  palette: {
    primary: {
      main: '#ffffff', // Brown for bakery theme
    },
    secondary: {
      main: '#6200EE', // Yellow for highlights
    },
    black: {
      main: '#000000',
    },
    error: {
      main: '#f44336',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial', // Use default fonts
  },
});

export default theme;
