import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AdminDashboardPage from '../../pages/AdminDashboardPage';
import React from 'react';

describe('AdminDashboardPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the Admin Dashboard page correctly', () => {
    render(<AdminDashboardPage />);

    // Check if the page title is displayed
    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();

    // Check if the Create a New User section is present
    expect(screen.getByText('Create a New User')).toBeInTheDocument();
  });

  it('displays mock users in the table', async () => {
    render(<AdminDashboardPage />);

    // Verify that mock users are displayed
    const rows = await screen.findAllByRole('row');
    expect(rows).toHaveLength(4); // Includes the header row + 3 mock users
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('Jim Beam')).toBeInTheDocument();
  });

  it('creates a new user when valid inputs are provided', async () => {
    render(<AdminDashboardPage />);

    // Fill in the new user form
    fireEvent.change(screen.getByLabelText('Username'), {
      target: { value: 'New User' },
    });
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'password123' },
    });

    // Click the Create User button
    fireEvent.click(screen.getByText('Create User'));

    // Verify that the new user is added to the table
    await waitFor(() => {
      expect(screen.getByText('New User')).toBeInTheDocument();
    });
  });

  it('shows validation errors for invalid inputs when creating a user', async () => {
    render(<AdminDashboardPage />);

    // Leave fields empty and click Create User
    fireEvent.click(screen.getByText('Create User'));

    // Verify that validation errors are displayed
    await waitFor(() => {
      expect(screen.getByText("Username can't be empty.")).toBeInTheDocument();
      expect(
        screen.getByText('Password must be at least 8 characters.')
      ).toBeInTheDocument();
    });
  });

  it('deletes a user when the delete button is clicked', async () => {
    render(<AdminDashboardPage />);

    // Click delete button for the first user
    const deleteButtons = screen.getAllByRole('button', { value: /delete/i });
    fireEvent.click(deleteButtons[0]);

    // Verify that the user is removed from the table
    await waitFor(() => {
      expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
    });
  });

  it('changes user difficulty when a new value is selected', async () => {
    render(<AdminDashboardPage />);

    // Find the select for the first user
    const selects = screen.getAllByRole('button', { value: /Green Thumb/i });
    fireEvent.mouseDown(selects[0]); // Open the dropdown

    // Select a new difficulty
    const menuItem = screen.getByText('Extra Help');
    fireEvent.click(menuItem);

    // Verify that the difficulty has been updated
    await waitFor(() => {
      expect(screen.getByText('Extra Help')).toBeInTheDocument();
    });
  });
});
