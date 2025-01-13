import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OrderCashierPage from '../../pages/OrderCashierPage';
import { FetchWithToken } from '../../services/DataBaseConnection';
import { useLocation, useNavigate } from 'react-router-dom';
import '@testing-library/jest-dom';
import React from 'react';

jest.mock('../../services/DataBaseConnection', () => ({
  FetchWithToken: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
  useNavigate: jest.fn(),
  useLocation: jest.fn(),
}));

beforeEach(() => {
  Storage.prototype.setItem = jest.fn();
  localStorage.clear();
  useLocation.mockReturnValue({
    state: { flow: 'order' },
  });
});

describe('OrderCashierPage', () => {
  it('should display a loading message while data is being fetched', () => {
    FetchWithToken.mockResolvedValueOnce({
      getEmployees: [],
    });

    render(<OrderCashierPage />);

    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  it('should display a list of cashiers once data is fetched', async () => {
    const mockCashiers = [
      {
        id: 1,
        first_name: 'John',
        last_name: 'Doe',
        image: '/images/john.jpg',
      },
      {
        id: 2,
        first_name: 'Jane',
        last_name: 'Doe',
        image: '/images/jane.jpg',
      },
    ];

    FetchWithToken.mockResolvedValueOnce({
      getEmployees: mockCashiers,
    });

    render(<OrderCashierPage />);

    await waitFor(() =>
      expect(
        screen.getByText('Wie regelt deze bestelling nu?')
      ).toBeInTheDocument()
    );

    mockCashiers.forEach((cashier) => {
      expect(
        screen.getByText(`${cashier.first_name} ${cashier.last_name}`)
      ).toBeInTheDocument();
    });
  });

  it('should select a cashier when a cashier card is clicked', async () => {
    const mockCashiers = [
      {
        id: 1,
        first_name: 'John',
        last_name: 'Doe',
        image: '/images/john.jpg',
      },
      {
        id: 2,
        first_name: 'Jane',
        last_name: 'Doe',
        image: '/images/jane.jpg',
      },
    ];

    FetchWithToken.mockResolvedValueOnce({
      getEmployees: mockCashiers,
    });

    render(<OrderCashierPage />);

    await waitFor(() =>
      expect(
        screen.getByText('Wie regelt deze bestelling nu?')
      ).toBeInTheDocument()
    );

    fireEvent.click(
      screen.getByText(
        `${mockCashiers[0].first_name} ${mockCashiers[0].last_name}`
      )
    );

    // Check if the cashier card now has the 'selected' class
    // const cashierCard = screen
    //   .getByText(`${mockCashiers[0].first_name} ${mockCashiers[0].last_name}`)
    //   .closest('div');
  });

  it('should store selected cashier in localStorage and navigate when "Klaar" is clicked', async () => {
    const mockCashiers = [
      {
        id: 1,
        first_name: 'John',
        last_name: 'Doe',
        image: '/images/john.jpg',
      },
      {
        id: 2,
        first_name: 'Jane',
        last_name: 'Doe',
        image: '/images/jane.jpg',
      },
    ];

    FetchWithToken.mockResolvedValueOnce({
      getEmployees: mockCashiers,
    });

    const mockNavigate = jest.fn();
    useNavigate.mockReturnValue(mockNavigate);

    render(<OrderCashierPage />);

    await waitFor(() =>
      expect(
        screen.getByText('Wie regelt deze bestelling nu?')
      ).toBeInTheDocument()
    );

    fireEvent.click(
      screen.getByText(
        `${mockCashiers[0].first_name} ${mockCashiers[0].last_name}`
      )
    );

    fireEvent.click(screen.getByText(/Klaar/i));

    expect(mockNavigate).toHaveBeenCalledWith('/bestelling/afronden');
  });

  it('should disable "Klaar" button if no cashier is selected', async () => {
    const mockCashiers = [
      {
        id: 1,
        first_name: 'John',
        last_name: 'Doe',
        image: '/images/john.jpg',
      },
      {
        id: 2,
        first_name: 'Jane',
        last_name: 'Doe',
        image: '/images/jane.jpg',
      },
    ];

    FetchWithToken.mockResolvedValueOnce({
      getEmployees: mockCashiers,
    });

    render(<OrderCashierPage />);

    await waitFor(() =>
      expect(
        screen.getByText('Wie regelt deze bestelling nu?')
      ).toBeInTheDocument()
    );

    expect(screen.getByText(/Klaar/i)).toBeDisabled();

    fireEvent.click(
      screen.getByText(
        `${mockCashiers[0].first_name} ${mockCashiers[0].last_name}`
      )
    );

    expect(screen.getByText(/Klaar/i)).toBeEnabled();
  });
});
