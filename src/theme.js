import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#6200EE',  // Brown for bakery theme
        },
        secondary: {
            main: '#ffffff',  // Yellow for highlights
        },
    },
    typography: {
        fontFamily: 'Roboto, Arial',  // Use default fonts
    },
});

export default theme;
