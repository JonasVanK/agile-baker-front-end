import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import theme from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import AdminLogin from './pages/AdminLogin';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import CustomerOrderPage from './pages/CustomerOrderPage';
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

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser(null); // Clears the user state
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}
      >
        <Router>
          <Header user={user} onLogout={handleLogout} />

          {/* Main Content Section */}
          <main role="main" style={{ flexGrow: 1, padding: '16px' }}>
            <Routes>
              {/* Public Route for Accessibility Statement */}
              <Route
                path="/toegankelijkheidsverklaring"
                element={<AccessibilityStatement />}
              />

              {/* Authentication-based routes */}
              {!user ? (
                <Route
                  path="/"
                  element={<AdminLogin onLogin={handleLogin} />}
                />
              ) : (
                <>
                  {/* Routes accessible to all logged-in users */}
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

                  {/* Redirect root path to landing page for logged-in users */}
                  <Route path="/" element={<Navigate to="/landing" />} />
                </>
              )}

              {/* Fallback route for all undefined paths */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          <Footer />
        </Router>
      </Box>
    </ThemeProvider>
  );
}

export default App;
