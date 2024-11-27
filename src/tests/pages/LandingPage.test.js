import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LandingPage from '../../pages/LandingPage';
import React from 'react';

describe('LandingPage', () => {
  it('renders the landing page correctly', () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Welcome to our bakery/i)).toBeInTheDocument();
    expect(screen.getByText(/Order Now/i)).toBeInTheDocument();
  });

  it('navigates to order page when clicking on "Order Now"', () => {
    const mockNavigate = jest.fn();
    jest.mock('react-router-dom', () => ({
      useNavigate: () => mockNavigate,
    }));

    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/Order Now/i));
    expect(mockNavigate).toHaveBeenCalledWith('/order-start');
  });
});

