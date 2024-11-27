import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Header from '../../components/Header';
import { MemoryRouter } from 'react-router-dom';
import React from 'react';

describe('Header', () => {
  it('renders correctly with admin user', () => {
    render(
      <MemoryRouter>
        <Header user="admin" onLogout={jest.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText(/Admin Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/Logout/i)).toBeInTheDocument();
  });

  it('calls logout function when Logout button is clicked', async () => {
    const mockLogout = jest.fn();
    render(
      <MemoryRouter>
        <Header user="admin" onLogout={mockLogout} />
      </MemoryRouter>
    );

    const logoutButton = screen.getByText(/Logout/i);
    await userEvent.click(logoutButton);

    expect(mockLogout).toHaveBeenCalled();
  });
});

