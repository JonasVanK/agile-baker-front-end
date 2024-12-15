import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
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

jest.mock('jwt-decode', () => {
  return jest.fn();
});

describe('App Component', () => {
  // const mockJwtDecode = require('jwt-decode');
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });
  // const mockOnLogin = jest.fn();

  it('renders the login page when no user is logged in', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/admin login page/i)).toBeInTheDocument();
    });
  });

  // it('navigates to the admin dashboard for admin users', async () => {
  //   localStorage.setItem('accessToken', JSON.stringify('mock-token'));
  //   mockJwtDecode.mockReturnValue({ is_admin: true }); // Mocking jwtDecode for admin
  //
  //   render(<App />);
  //
  //   await waitFor(() => {
  //     expect(screen.getByText(/admin dashboard/i)).toBeInTheDocument();
  //   });
  // });
  //
  // it('navigates to the landing page for regular users', async () => {
  //   localStorage.setItem('accessToken', JSON.stringify('mock-token'));
  //   mockJwtDecode.mockReturnValue({ is_admin: false }); // Mocking jwtDecode for regular user
  //
  //   render(<App />);
  //
  //   await waitFor(() => {
  //     expect(screen.getByText(/landing page/i)).toBeInTheDocument();
  //   });
  // });
  //
  // it('logs out the user when logout is triggered', async () => {
  //   localStorage.setItem('accessToken', JSON.stringify('mock-token'));
  //   mockJwtDecode.mockReturnValue({ is_admin: true }); // Mocking jwtDecode for admin
  //
  //   render(<App />);
  //
  //   await waitFor(() => {
  //     expect(
  //       screen.getByRole('button', { name: /logout/i })
  //     ).toBeInTheDocument();
  //   });
  //
  //   // Simulate logout
  //   fireEvent.click(screen.getByRole('button', { name: /logout/i }));
  //
  //   await waitFor(() => {
  //     expect(screen.getByText(/admin login page/i)).toBeInTheDocument();
  //   });
  //
  //   // Ensure the token is removed
  //   expect(localStorage.getItem('accessToken')).toBeNull();
  // });
});
