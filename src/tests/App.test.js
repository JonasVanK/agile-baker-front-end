import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import App from '../App.js';

// Mock components with explicit display names
jest.mock('../components/Header', () => {
  const MockHeader = ({ user, onLogout }) => (
    <div>
      Mock Header
      {user && <button onClick={onLogout}>Logout</button>}
    </div>
  );
  MockHeader.displayName = 'MockHeader';
  return MockHeader;
});

jest.mock('date-fns/locale', () => ({
  nlBE: {},
}));

jest.mock('../components/Footer', () => {
  const MockFooter = () => <div>Mock Footer</div>;
  MockFooter.displayName = 'MockFooter';
  return MockFooter;
});

jest.mock('../pages/LoginPage', () => {
  const MockLoginPage = () => <div>Admin Login Page</div>;
  MockLoginPage.displayName = 'MockLoginPage';
  return MockLoginPage;
});

jest.mock('../pages/LandingPage', () => {
  const MockLandingPage = () => <div>Landing Page</div>;
  MockLandingPage.displayName = 'MockLandingPage';
  return MockLandingPage;
});

jest.mock('../pages/AdminDashboardPage', () => {
  const MockAdminDashboardPage = () => <div>Admin Dashboard</div>;
  MockAdminDashboardPage.displayName = 'MockAdminDashboardPage';
  return MockAdminDashboardPage;
});

describe('App Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders the login page when no user is logged in', () => {
    render(
      <Router>
        <App />
      </Router>
    );

    expect(screen.getByText(/admin login page/i)).toBeInTheDocument();
  });

  it('navigates to the admin dashboard for admin users', async () => {
    localStorage.setItem('accessToken', JSON.stringify({ is_admin: true }));

    render(
      <Router>
        <App />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText(/admin dashboard/i)).toBeInTheDocument();
    });
  });

  it('navigates to the landing page for regular users', async () => {
    localStorage.setItem('accessToken', JSON.stringify({ is_admin: false }));

    render(
      <Router>
        <App />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText(/landing page/i)).toBeInTheDocument();
    });
  });

  it('logs out the user when logout is triggered', async () => {
    localStorage.setItem('accessToken', JSON.stringify({ is_admin: true }));

    render(
      <Router>
        <App />
      </Router>
    );

    await waitFor(() => {
      fireEvent.click(screen.getByText(/logout/i));
    });

    await waitFor(() => {
      expect(screen.getByText(/admin login page/i)).toBeInTheDocument();
    });
    expect(localStorage.getItem('accessToken')).toBeNull();
  });
});

