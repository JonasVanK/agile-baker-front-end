import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PickUpPage from '../../pages/PickUpPage';
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

jest.mock('../../components/DataBaseConnection', () => ({
  __esModule: true,
  default: jest.fn((query) => {
    if (query.includes('getProductsByDayOfWeek')) {
      return Promise.resolve({
        getProductsByDayOfWeek: [
          { id: 1, product_name: 'Bread', price: 2.5, day_of_week: 'Monday' },
        ],
      });
    }
    if (query.includes('getOrders')) {
      return Promise.resolve({
        getOrders: [
          {
            id: 1,
            price: 10,
            completed: false,
            order_date: '2024-11-25',
            products: [
              { id: 'p1', product_name: 'Bread', price: 5, amount: 2 },
            ],
          },
        ],
      });
    }
    return Promise.reject(new Error('Unknown query'));
  }),
}));

describe('PickUpPage Component Tests', () => {
  const mockNavigate = jest.fn();

  jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useNavigate: () => mockNavigate,
  }));

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should display a loading spinner while data is being fetched', () => {
    mockFetchWithToken.mockImplementation(() => new Promise(() => {})); // Simulate ongoing fetch
    render(
      <Router>
        <PickUpPage />
      </Router>
    );

    expect(screen.getByText(/Loading orders/i)).toBeInTheDocument();
    expect(screen.queryByText(/Order ID:/i)).not.toBeInTheDocument();
  });

  it('should display orders when data is successfully fetched', async () => {
    mockFetchWithToken.mockResolvedValueOnce({
      getOrders: [
        {
          id: 1,
          price: 20.5,
          completed: false,
          order_date: '2024-11-20',
          products: [
            { id: 'p1', product_name: 'Apples', price: 2.5, amount: 4 },
            { id: 'p2', product_name: 'Bananas', price: 1.5, amount: 6 },
          ],
        },
      ],
    });

    render(
      <Router>
        <PickUpPage />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText(/Order ID: 1/i)).toBeInTheDocument();
      expect(screen.getByText(/Total Price: \$20.50/i)).toBeInTheDocument();
      expect(screen.getByText(/Apples/i)).toBeInTheDocument();
      expect(screen.getByText(/Bananas/i)).toBeInTheDocument();
    });
  });

  it('should display orders even when no products are associated', async () => {
    mockFetchWithToken.mockResolvedValueOnce({
      getOrders: [
        {
          id: 2,
          price: 15.0,
          completed: true,
          order_date: '2024-11-20',
          products: [],
        },
      ],
    });

    render(
      <Router>
        <PickUpPage />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText(/Order ID: 2/i)).toBeInTheDocument();
      expect(screen.getByText(/Total Price: \$15.00/i)).toBeInTheDocument();
      expect(screen.getByText(/Products:/i)).toBeInTheDocument();
    });
  });

  it('should display an error message if fetching orders fails', async () => {
    mockFetchWithToken.mockRejectedValueOnce(new Error('Fetch failed'));

    render(
      <Router>
        <PickUpPage />
      </Router>
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Failed to load orders. Please try again later./i)
      ).toBeInTheDocument();
    });

    const retryButton = screen.getByText(/Terug/i);
    expect(retryButton).toBeInTheDocument();
    userEvent.click(retryButton);

    expect(mockNavigate).toHaveBeenCalledWith('/landing');
  });

  it('should display empty state if no orders are returned', async () => {
    mockFetchWithToken.mockResolvedValueOnce({ getOrders: [] });

    render(
      <Router>
        <PickUpPage />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText(/Orders for/i)).toBeInTheDocument();
      expect(
        screen.getByText(/No orders available for today./i)
      ).toBeInTheDocument();
    });
  });

  it('should navigate back to landing page when "Terug" button is clicked', async () => {
    mockFetchWithToken.mockResolvedValueOnce({
      getOrders: [
        {
          id: 2,
          price: 15.75,
          completed: true,
          order_date: '2024-11-20',
          products: [
            { id: 'p3', product_name: 'Cherries', price: 3.5, amount: 3 },
          ],
        },
      ],
    });

    render(
      <Router>
        <PickUpPage />
      </Router>
    );

    await waitFor(() => {
      const backButton = screen.getByText(/Terug/i);
      userEvent.click(backButton);
    });

    expect(mockNavigate).toHaveBeenCalledWith('/landing');
  });

  it('should handle unexpected data gracefully', async () => {
    mockFetchWithToken.mockResolvedValueOnce({
      getOrders: [
        {
          id: 3,
          price: null,
          completed: null,
          order_date: null,
          products: null,
        },
      ],
    });

    render(
      <Router>
        <PickUpPage />
      </Router>
    );

    await waitFor(() => {
      expect(screen.getByText(/Order ID: 3/i)).toBeInTheDocument();
      expect(screen.getByText(/Total Price: \$0.00/i)).toBeInTheDocument();
      expect(screen.getByText(/Products:/i)).toBeInTheDocument();
      expect(screen.getByText(/No products available./i)).toBeInTheDocument();
    });
  });
});
