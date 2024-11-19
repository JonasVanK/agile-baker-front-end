import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import theme from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLogin from './pages/AdminLogin';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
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

  useEffect(() => {
    // Check if a token exists and validate it
    const token = localStorage.getItem('token');
    if (token) {
      // Optionally validate the token with the backend
      setUser('user'); // Replace with decoded role from token
    }
  }, []);

  const handleLogin = (username) => setUser(username);
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <body>
          <Header user={user} onLogout={handleLogout} />
          <main
            style={{
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Routes>
              <Route
                path="/toegankelijkheidsverklaring"
                element={<AccessibilityStatement />}
              />
              {!user ? (
                <Route
                  path="/"
                  element={<AdminLogin onLogin={handleLogin} />}
                />
              ) : (
                <>
                  <Route path="/landing" element={<LandingPage />} />
                  <Route path="/bestelling" element={<OrderStartPage />} />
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
          </main>
          <Footer />
        </body>
      </Router>
    </ThemeProvider>
  );
}

export default App;
