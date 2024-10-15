import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Container } from '@mui/material';
import theme from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import CustomerOrderPage from './pages/CustomerOrderPage';

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Header />
            <Container maxWidth="lg" sx={{ minHeight: '80vh', paddingTop: 2 }}>
                <CustomerOrderPage />
            </Container>
            <Footer />
        </ThemeProvider>
    );
}

export default App;
