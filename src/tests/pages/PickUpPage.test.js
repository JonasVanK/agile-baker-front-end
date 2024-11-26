import { render, screen, waitFor } from '@testing-library/react';
import PickUpPage from '../../pages/PickUpPage';
import FetchWithToken from '../../components/DataBaseConnection';
import React from 'react';

jest.mock('../../components/DataBaseConnection');

describe('PickUpPage', () => {
  it('shows loading spinner initially', () => {
    render(<PickUpPage />);
    expect(screen.getByText(/Loading orders/i)).toBeInTheDocument();
  });

  it('displays orders when fetch is successful', async () => {
    FetchWithToken.mockResolvedValue({
      getOrders: [
        {
          id: 1,
          price: 10,
          completed: false,
          order_date: '2024-11-25',
          products: [{ id: 'p1', product_name: 'Bread', price: 5, amount: 2 }],
        },
      ],
    });

    render(<PickUpPage />);
    await waitFor(() => {
      expect(screen.getByText(/Order ID: 1/i)).toBeInTheDocument();
      expect(screen.getByText(/Total Price: \$10/i)).toBeInTheDocument();
    });
  });

  it('displays an error message on fetch failure', async () => {
    FetchWithToken.mockRejectedValue(new Error('Fetch failed'));

    render(<PickUpPage />);
    await waitFor(() =>
      expect(screen.getByText(/Failed to load orders/i)).toBeInTheDocument()
    );
  });
});
