import { render, screen, fireEvent } from '@testing-library/react';
import AdminDashboard from '../../pages/AdminDashboard';
import { MemoryRouter } from 'react-router-dom';
import React from 'react';

describe('AdminDashboard', () => {
  it('renders the admin dashboard with no issues', () => {
    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>
    );

    expect(screen.getByText(/Admin Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/Manage Orders/i)).toBeInTheDocument();
  });

  it('displays order details when selected', () => {
    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/View Orders/i));
    expect(screen.getByText(/Order ID/i)).toBeInTheDocument();
  });
});

