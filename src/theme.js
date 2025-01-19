import { createTheme } from '@mui/material/styles';
import { nlBE } from 'date-fns/locale';
import { setDefaultOptions } from 'date-fns';

setDefaultOptions({ locale: nlBE });

const theme = createTheme({
  palette: {
    primary: {
      main: '#ffffff',
    },
    secondary: {
      main: '#6200EE',
    },
    black: {
      main: '#000000',
    },
    error: {
      main: '#FA0547',
    },
    secondaryHover: {
      main: '#5a06cc',
    },
    grey: {
      main: '#727272',
    },
  },
  typography: {
    fontFamily: 'Poppins, Arial',
    h1: {
      fontSize: 50,
      marginBottom: 20,
      marginTop: 20,
    },
    h2: {
      fontSize: 30,
      marginBottom: 4,
      marginTop: 4,
    },
    h3: {
      fontSize: 25,
      marginBottom: 4,
      marginTop: 4,
    },
  },
});

export default theme;
