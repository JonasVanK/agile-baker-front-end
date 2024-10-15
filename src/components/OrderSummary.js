import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#795548', // Brown (for bakery theme)
        },
        secondary: {
            main: '#ffb74d', // Orange (for highlights)
        },
    },
    typography: {
        fontFamily: 'Roboto, Arial',
        h1: {
            fontSize: '2.5rem',
            fontWeight: 'bold',
        },
        h4: {
            fontSize: '1.8rem',
            color: '#795548',
        },
        body1: {
            fontSize: '1rem',
            color: '#555555',
        },
    },
});

export default theme;
