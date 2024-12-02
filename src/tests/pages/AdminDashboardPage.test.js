import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AdminDashboardPage from '../../pages/AdminDashboardPage';

describe('AdminDashboardPage', () => {
  it('renders the dashboard title', () => {
    render(<AdminDashboardPage />);
    expect(
      screen.getByRole('heading', { name: /admin dashboard/i })
    ).toBeInTheDocument();
  });

  it('renders the user table', () => {
    render(<AdminDashboardPage />);
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('adds a new user with valid data', () => {
    render(<AdminDashboardPage />);

    const usernameInput = screen.getByLabelText(/username/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const createButton = screen.getByRole('button', { name: /create user/i });

    fireEvent.change(usernameInput, { target: { value: 'New User' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(createButton);

    expect(screen.getByText('New User')).toBeInTheDocument();
  });

  it('shows validation errors for invalid input', () => {
    render(<AdminDashboardPage />);

    const createButton = screen.getByRole('button', { name: /create user/i });
    fireEvent.click(createButton);

    expect(screen.getByText(/username can't be empty/i)).toBeInTheDocument();
    expect(
      screen.getByText(/password must be at least 8 characters/i)
    ).toBeInTheDocument();
  });

  it('deletes a user', () => {
    render(<AdminDashboardPage />);

    const deleteButton = screen.getAllByRole('button', { name: /delete/i })[0];
    fireEvent.click(deleteButton);

    expect(screen.queryByText(/john doe/i)).not.toBeInTheDocument();
  });

  it('updates user difficulty', () => {
    render(<AdminDashboardPage />);

    const dropdown = screen.getAllByRole('button')[0]; // Assuming the dropdown for the first user
    fireEvent.mouseDown(dropdown);

    const menuItem = screen.getByRole('option', { name: /extra help/i });
    fireEvent.click(menuItem);

    expect(screen.getByText(/extra help/i)).toBeInTheDocument();
  });
});
