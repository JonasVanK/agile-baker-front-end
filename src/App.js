// src/App.js

import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import theme from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLogin from './pages/AdminLogin';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import PaymentPage from './pages/PaymentPage';
import AccessibilityStatement from './pages/AccessibilityStatement';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from 'react-router-dom';
import OrderStartPage from './pages/OrderStartPage';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (username) => setUser(username);
  const handleLogout = () => setUser(null);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Header user={user} onLogout={handleLogout} />{' '}
        {/* Header for all pages */}
        <main
          style={{
            flexGrow: 1,
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            minHeight: '80vh',
          }}
        >
          <Box component="div" sx={{ flexGrow: 1 }}>
            <Routes>
              {/* Accessibility Statement accessible to everyone */}
              <Route
                path="/toegankelijkheidsverklaring"
                element={<AccessibilityStatement />}
              />

              {/* Routes based on user authentication */}
              {!user ? (
                <Route
                  path="/"
                  element={<AdminLogin onLogin={handleLogin} />}
                />
              ) : (
                <>
                  <Route path="/landing" element={<LandingPage />} />
                  <Route path="/bestelling" element={<OrderStartPage />} />
                  <Route path="/payment" element={<PaymentPage />} />

                  {/* Admin-only route */}
                  {user === 'admin' && (
                    <Route
                      path="/admin-dashboard"
                      element={<AdminDashboard />}
                    />
                  )}
                  <Route path="/" element={<Navigate to="/landing" />} />
                </>
              )}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </Box>
        </main>
        <Footer /> {/* Footer for all pages */}
      </Router>
    </ThemeProvider>
  );
}

export default App;
