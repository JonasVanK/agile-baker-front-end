import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { jwtDecode } from 'jwt-decode';
import theme from './theme';
import Header from './components/Header';
import Footer from './components/Footer';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from 'react-router-dom';

// Lazy-loaded components for improved performance.
const AdminLogin = React.lazy(() => import('./pages/LoginPage'));
const LandingPage = React.lazy(() => import('./pages/LandingPage'));
const OverviewPage = React.lazy(() => import('./pages/OverviewPage'));
const PickUpPage = React.lazy(() => import('./pages/PickUpPage'));
const PickUpPageDetails = React.lazy(() => import('./pages/PickUpPageDetails'));
const AdminDashboard = React.lazy(() => import('./pages/AdminDashboardPage'));
const DashboardProductPage = React.lazy(
  () => import('./pages/DashboardProductPage')
);
const DashboardSitePage = React.lazy(() => import('./pages/DashboardSitePage'));
const BankcontactPage = React.lazy(() => import('./pages/BankcontactPage'));
const CashReceivedPage = React.lazy(() => import('./pages/CashReceivedPage'));
const CashReturnPage = React.lazy(() => import('./pages/CashReturnPage'));
const PayconiqPage = React.lazy(() => import('./pages/PayconiqPage'));
const AccessibilityStatement = React.lazy(
  () => import('./pages/AccessibilityStatementPage')
);
const OrderStartPage = React.lazy(() => import('./pages/OrderStartPage'));
const OrderSelectPage = React.lazy(() => import('./pages/OrderSelectPage'));
const OrderFinishPage = React.lazy(() => import('./pages/OrderFinishPage'));
const OrderCashierPage = React.lazy(() => import('./pages/OrderCashierPage'));
const PaymentSelectionPage = React.lazy(
  () => import('./pages/PaymentSelectionPage')
);

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('accessToken'); // Check for stored token
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setUser(decodedToken.is_admin ? 'admin' : 'user');
      } catch (err) {
        console.error('Invalid token:', err);
        localStorage.removeItem('accessToken'); // Clean up invalid token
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
            aria-label="Main content"
            tabIndex="-1"
            aria-live="polite"
            style={{
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <React.Suspense fallback={<div>Loading...</div>}>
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
                    <Route path="/overzicht" element={<OverviewPage />} />
                    <Route path="/bestelling" element={<OrderStartPage />} />
                    <Route path="/afhalen" element={<PickUpPage />} />
                    <Route path="/bankcontact" element={<BankcontactPage />} />
                    <Route
                      path="/pickup-details"
                      element={<PickUpPageDetails />}
                    />
                    <Route
                      path="/payconiq-payment"
                      element={<PayconiqPage />}
                    />
                    <Route
                      path="/bestelling/selecteer"
                      element={<OrderSelectPage />}
                    />
                    <Route
                      path="/bestelling/kassabeheerder"
                      element={<OrderCashierPage />}
                    />
                    <Route
                      path="/bestelling/afronden"
                      element={<OrderFinishPage />}
                    />
                    <Route
                      path="/PaymentSelectionPage"
                      element={<PaymentSelectionPage />}
                    />
                    <Route
                      path="/cash/ontvangen"
                      element={<CashReceivedPage />}
                    />
                    <Route
                      path="/cash/teruggeven"
                      element={<CashReturnPage />}
                    />
                    {/* Admin-only route */}
                    {user === 'admin' && (
                      <>
                        <Route
                          path="/admin-dashboard"
                          element={<AdminDashboard />}
                        />
                        <Route
                          path="/producten-dashboard"
                          element={<DashboardProductPage />}
                        />
                        <Route
                          path="/site-dashboard"
                          element={<DashboardSitePage />}
                        />
                      </>
                    )}
                    <Route path="/" element={<Navigate to="/landing" />} />
                  </>
                )}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </React.Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
