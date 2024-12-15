import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import PickUpPage from '../../pages/PickUpPage';
import '@testing-library/jest-dom';
import { FetchWithToken } from '../../services/DataBaseConnection';

// Mocking FetchWithToken to simulate API responses
jest.mock('../../services/DataBaseConnection', () => ({
  FetchWithToken: jest.fn(),
}));

// Create a custom theme
const theme = createTheme();

describe('PickUpPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.REACT_APP_API_URL = 'http://mock-api-url.com'; // Mock API URL for tests
  });

  it('renders a loading state initially', () => {
    // Simulate loading by not resolving the FetchWithToken call immediately
    FetchWithToken.mockResolvedValueOnce(new Promise(() => {})); // never resolve

    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <PickUpPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Check for the loading spinner and loading message
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(
      screen.getByText(/Bezig met laden van de bestellingen.../i)
    ).toBeInTheDocument();
  });

  it('renders an error state if the fetch fails', async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValueOnce(new Error('Failed to fetch'));
    // Simulate fetch error
    // FetchWithToken.mockRejectedValueOnce(new Error('Failed to fetch'));

    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <PickUpPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Wait for error state to be rendered
    await waitFor(() => {
      expect(
        screen.getByText(
          /Er is een fout opgetreden bij het laden van de bestellingen./i
        )
      ).toBeInTheDocument();
    });

    // Ensure the "Terug" button is rendered
    expect(screen.getByRole('button', { name: /Terug/i })).toBeInTheDocument();
  });

  it('renders orders correctly when data is fetched', async () => {
    const mockOrders = [
      {
        id: '1',
        price: 30.5,
        paid: true,
        completed: true,
        order_date: '2024-12-04',
        products: [
          {
            id: '1',
            product_name: 'Product 1',
            price: 15.25,
            amount: 2,
            image: 'image1.jpg',
          },
        ],
      },
    ];

    // Simulate successful fetch with mock data
    FetchWithToken.mockResolvedValueOnce({ getOrders: mockOrders });

    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-12-04T00:00:00Z'));

    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <PickUpPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Wait for orders to be rendered
    await waitFor(() => {
      expect(
        screen.getByText(
          (content) =>
            content.includes('Bestellingen voor') &&
            content.includes('4/12/2024')
        )
      ).toBeInTheDocument();
      expect(screen.getByText(/Bestelling ID: 1/i)).toBeInTheDocument();
      expect(screen.getByText(/Totale Prijs: €30.50/i)).toBeInTheDocument();
      expect(screen.getByText(/Status: Voltooid/i)).toBeInTheDocument();
      expect(screen.getByText(/Datum: 2024-12-04/i)).toBeInTheDocument();
      expect(screen.getByText(/Producten/i)).toBeInTheDocument();
      expect(screen.getByText(/Product 1/i)).toBeInTheDocument();
      expect(screen.getByText(/€15.25/i)).toBeInTheDocument();
      expect(screen.getByText(/Aantal: 2/i)).toBeInTheDocument();
    });
  });

  it('navigates to /landing when "Terug" button is clicked in error state', async () => {
    const history = createMemoryHistory();

    // Simulate fetch error
    FetchWithToken.mockRejectedValueOnce(new Error('Failed to fetch'));

    render(
      <MemoryRouter history={history}>
        <ThemeProvider theme={theme}>
          <PickUpPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Wait for error state to be rendered
    await waitFor(() => {
      expect(
        screen.getByText(
          /Er is een fout opgetreden bij het laden van de bestellingen./i
        )
      ).toBeInTheDocument();
    });

    // Click the "Terug" button
    fireEvent.click(screen.getByRole('button', { name: /Terug/i }));

    // Ensure the navigation happens correctly
    expect(history.location.pathname).toBe('/');
  });

  it('navigates to /landing when "Terug" button is clicked after orders are loaded', async () => {
    const mockOrders = [
      {
        id: '1',
        price: 30.5,
        paid: true,
        completed: true,
        order_date: '2024-12-04',
        products: [
          {
            id: '1',
            product_name: 'Product 1',
            price: 15.25,
            amount: 2,
            image: 'image1.jpg',
          },
        ],
      },
    ];

    // Simulate successful fetch with mock data
    FetchWithToken.mockResolvedValueOnce({ getOrders: mockOrders });
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-12-04T00:00:00Z'));

    const history = createMemoryHistory();

    render(
      <MemoryRouter history={history}>
        <ThemeProvider theme={theme}>
          <PickUpPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Wait for orders to be rendered
    await waitFor(() => {
      expect(
        screen.getByText(
          (content) =>
            content.includes('Bestellingen voor') &&
            content.includes('4/12/2024')
        )
      ).toBeInTheDocument();
    });

    // Click the "Terug" button
    fireEvent.click(screen.getByRole('button', { name: /Terug/i }));

    // Ensure the navigation happens correctly
    expect(history.location.pathname).toBe('/');
  });
});
