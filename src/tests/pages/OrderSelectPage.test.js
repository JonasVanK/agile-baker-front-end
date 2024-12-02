import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import OrderSelectPage from '../../pages/OrderSelectPage';
import * as FetchWithToken from '../../services/DataBaseConnection'; // Mock this service

jest.mock('../../services/DataBaseConnection', () => ({
  FetchWithToken: jest.fn(),
}));

describe('OrderSelectPage', () => {
  const mockProducts = [
    {
      id: 1,
      product_name: 'Brood',
      price: 2.5,
      day_of_week: 'Monday',
      image: '/images/bread1.jpg',
    },
    {
      id: 2,
      product_name: 'Croissant',
      price: 1.0,
      day_of_week: 'Monday',
      image: '/images/bread2.jpg',
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the page with loading spinner initially', async () => {
    FetchWithToken.FetchWithToken.mockResolvedValueOnce({
      getProductsByDayOfWeek: mockProducts,
    });

    render(
      <Router>
        <OrderSelectPage />
      </Router>
    );

    expect(screen.getByText(/loading products/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText(/producten selecteren/i)).toBeInTheDocument();
    });
  });

  it('renders available products correctly', async () => {
    FetchWithToken.FetchWithToken.mockResolvedValueOnce({
      getProductsByDayOfWeek: mockProducts,
    });

    render(
      <Router>
        <OrderSelectPage />
      </Router>
    );

    await waitFor(() => {
      mockProducts.forEach((product) => {
        expect(screen.getByText(product.product_name)).toBeInTheDocument();
        expect(
          screen.getByText(`€${product.price.toFixed(2)}`)
        ).toBeInTheDocument();
      });
    });
  });

  it('adds a product to selected products when clicked', async () => {
    FetchWithToken.FetchWithToken.mockResolvedValueOnce({
      getProductsByDayOfWeek: mockProducts,
    });

    render(
      <Router>
        <OrderSelectPage />
      </Router>
    );

    await waitFor(() => {
      fireEvent.click(screen.getByText('Brood'));
    });

    expect(screen.getByText(/geselecteerde producten/i)).toBeInTheDocument();
    expect(screen.getByText('Brood')).toBeInTheDocument();
    expect(screen.getByText(/aantal: 1/i)).toBeInTheDocument();
  });

  it('increments product count on repeated selection', async () => {
    FetchWithToken.FetchWithToken.mockResolvedValueOnce({
      getProductsByDayOfWeek: mockProducts,
    });

    render(
      <Router>
        <OrderSelectPage />
      </Router>
    );

    await waitFor(() => {
      fireEvent.click(screen.getByText('Brood'));
      fireEvent.click(screen.getByText('Brood'));
    });

    expect(screen.getByText(/aantal: 2/i)).toBeInTheDocument();
  });

  it('removes a product from selected products when the remove button is clicked', async () => {
    FetchWithToken.FetchWithToken.mockResolvedValueOnce({
      getProductsByDayOfWeek: mockProducts,
    });

    render(
      <Router>
        <OrderSelectPage />
      </Router>
    );

    await waitFor(() => {
      fireEvent.click(screen.getByText('Brood'));
      fireEvent.click(screen.getByRole('button', { name: /verwijder/i }));
    });

    expect(screen.queryByText(/aantal: 1/i)).not.toBeInTheDocument();
  });

  it('navigates to cashier selection on "Klaar" button click', async () => {
    const mockNavigate = jest.fn();
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }));

    FetchWithToken.FetchWithToken.mockResolvedValueOnce({
      getProductsByDayOfWeek: mockProducts,
    });

    render(
      <Router>
        <OrderSelectPage />
      </Router>
    );

    await waitFor(() => {
      fireEvent.click(screen.getByText('Brood'));
    });

    fireEvent.click(screen.getByRole('button', { name: /klaar/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/bestelling/kassabeheerder');
  });
});
