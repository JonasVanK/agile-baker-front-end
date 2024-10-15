import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#795548',  // Brown for bakery theme
        },
        secondary: {
            main: '#ffeb3b',  // Yellow for highlights
        },
    },
    typography: {
        fontFamily: 'Roboto, Arial',  // Use default fonts
    },
});

export default theme;
