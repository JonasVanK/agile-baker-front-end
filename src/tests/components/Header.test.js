import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from '../../components/Header';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

describe('Header', () => {
  const mockLogout = jest.fn();

  it('renders navigation links', () => {
    render(
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header user="admin" onLogout={mockLogout} />
      </Router>
    );

    expect(
      screen.getByRole('button', { name: /admin dashboard/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /logout/i })).toBeInTheDocument();
  });

  it('calls logout when the logout button is clicked', () => {
    render(
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header user="admin" onLogout={mockLogout} />
      </Router>
    );

    const logoutButton = screen.getByRole('button', { name: /logout/i });
    fireEvent.click(logoutButton);

    expect(mockLogout).toHaveBeenCalled();
  });

  it('navigates to home when the logo is clicked', () => {
    render(
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header user="admin" onLogout={mockLogout} />
      </Router>
    );

    const logo = screen.getByAltText(/bakery logo/i);
    fireEvent.click(logo);

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  it('shows "Admin Dashboard" for admin users', () => {
    render(
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header user="admin" onLogout={mockLogout} />
      </Router>
    );

    expect(
      screen.getByRole('button', { name: /admin dashboard/i })
    ).toBeInTheDocument();
  });

  it('does not show "Admin Dashboard" for regular users', () => {
    render(
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header user="user" onLogout={mockLogout} />
      </Router>
    );

    expect(
      screen.queryByRole('button', { name: /admin dashboard/i })
    ).not.toBeInTheDocument();
  });

  it('shows skip link for accessibility', () => {
    render(
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header user="admin" onLogout={mockLogout} />
      </Router>
    );

    const skipLink = screen.getByRole('button', {
      name: /skip to main content/i,
    });
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute('href', '#main-content');
  });
});
