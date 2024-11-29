import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { jwtDecode } from 'jwt-decode';
import theme from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLogin from './pages/AdminLogin';
import LandingPage from './pages/LandingPage';
import PickUpPage from './pages/PickUpPage';
import AdminDashboard from './pages/AdminDashboard';
import AccessibilityStatement from './pages/AccessibilityStatement';

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from 'react-router-dom';
import OrderStartPage from './pages/OrderStartPage';
import OrderSelectPage from './pages/OrderSelectPage';

function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setUser(decodedToken.is_admin ? 'admin' : 'user');
      } catch (err) {
        console.error('Invalid token:', err);
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData.user); // Sets 'admin' or 'user'
  };
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('accessToken');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="container">
          <Header user={user} onLogout={handleLogout} />
          <main
            id="main-content"
            style={{
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              tabIndex: '-1',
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
                  <Route
                    path="/bestelling/selecteer"
                    element={<OrderSelectPage />}
                  />
                  <Route path="/payment" />
                  <Route path="/afhalen" element={<PickUpPage />} />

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
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
