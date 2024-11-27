import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import App from '../App';

import AdminDashboard from '../pages/AdminDashboard';
import React from 'react';

// eslint-disable-next-line react/display-name
jest.mock('../components/Header', () => () => <div>Mock Header</div>);

describe('App', () => {
  it('renders the landing page on root path', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/Landing Page/i)).toBeInTheDocument();
  });

  it('renders the admin dashboard when navigating to /admin-dashboard', () => {
    render(
      <MemoryRouter initialEntries={['/admin-dashboard']}>
        <Routes>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Admin Dashboard/i)).toBeInTheDocument();
  });

  it('renders not found page for invalid routes', () => {
    render(
      <MemoryRouter initialEntries={['/invalid-route']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText(/404 Not Found/i)).toBeInTheDocument();
  });
});

