import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from '../../components/Header';

describe('Header', () => {
  const mockLogout = jest.fn();

  it('renders navigation links', () => {
    render(
      <Router>
        <Header user="admin" onLogout={mockLogout} />
      </Router>
    );

    // Check for buttons with aria-labels
    expect(
      screen.getByRole('button', { name: /admin dashboard/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /logout/i })).toBeInTheDocument();
  });

  it('calls logout when the logout button is clicked', () => {
    render(
      <Router>
        <Header user="admin" onLogout={mockLogout} />
      </Router>
    );

    const logoutButton = screen.getByRole('button', { name: /logout/i });
    fireEvent.click(logoutButton);

    expect(mockLogout).toHaveBeenCalled();
  });

  it('shows "Admin Dashboard" for admin users', () => {
    render(
      <Router>
        <Header user="admin" onLogout={mockLogout} />
      </Router>
    );

    expect(
      screen.getByRole('button', { name: /admin dashboard/i })
    ).toBeInTheDocument();
  });

  it('does not show "Admin Dashboard" for regular users', () => {
    render(
      <Router>
        <Header user="user" onLogout={mockLogout} />
      </Router>
    );

    expect(
      screen.queryByRole('button', { name: /admin dashboard/i })
    ).not.toBeInTheDocument();
  });
});

