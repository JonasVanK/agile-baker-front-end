import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import OrderCashierPage from '../../pages/OrderCashierPage';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

describe('OrderCashierPage', () => {
  it('should display a loading message while data is being fetched', async () => {
    await act(async () => {
      render(
        <MemoryRouter
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <OrderCashierPage />
        </MemoryRouter>
      );
    });

    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  it('should display a list of cashiers once data is fetched', async () => {
    await act(async () => {
      render(
        <MemoryRouter
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <OrderCashierPage />
        </MemoryRouter>
      );
    });

    await waitFor(() =>
      expect(
        screen.getByText('Wie regelt deze bestelling nu?')
      ).toBeInTheDocument()
    );

    // Add more assertions as needed
  });

  it('should disable "Klaar" button if no cashier is selected', async () => {
    await act(async () => {
      render(
        <MemoryRouter
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <OrderCashierPage />
        </MemoryRouter>
      );
    });

    await waitFor(() =>
      expect(
        screen.getByText('Wie regelt deze bestelling nu?')
      ).toBeInTheDocument()
    );

    expect(screen.getByText(/Klaar/i)).toBeDisabled();
  });
});
