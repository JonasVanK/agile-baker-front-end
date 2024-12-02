import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OrderCashierPage from '../../pages/OrderCashierPage';
import { BrowserRouter as Router } from 'react-router-dom';

jest.mock('../../services/DataBaseConnection', () => ({
  FetchWithToken: jest.fn(() =>
    Promise.resolve({
      getEmployees: [
        { id: 1, first_name: 'John', last_name: 'Doe', image: '' },
        { id: 2, first_name: 'Jane', last_name: 'Smith', image: '' },
      ],
    })
  ),
}));

describe('OrderCashierPage', () => {
  it('renders loading state', () => {
    render(
      <Router>
        <OrderCashierPage />
      </Router>
    );
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('displays cashiers and allows selection', async () => {
    render(
      <Router>
        <OrderCashierPage />
      </Router>
    );

    await waitFor(() =>
      expect(screen.getByText(/john doe/i)).toBeInTheDocument()
    );
    expect(screen.getByText(/jane smith/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/john doe/i));
    expect(screen.getByRole('button', { name: /klaar/i })).not.toBeDisabled();
  });

  it('navigates on "Klaar" button click', async () => {
    const mockNavigate = jest.fn();
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }));

    render(
      <Router>
        <OrderCashierPage />
      </Router>
    );

    await waitFor(() => fireEvent.click(screen.getByText(/john doe/i)));

    fireEvent.click(screen.getByRole('button', { name: /klaar/i }));
    await waitFor(() => expect(mockNavigate).toHaveBeenCalledWith('/landing'));
  });
});
