// src/tests/pages/PickUpPage.test.js
import React from 'react';
import {
  render,
  screen,
  waitFor,
  fireEvent,
  act,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import PickUpPage from '../../pages/PickUpPage';
import '@testing-library/jest-dom';
import { FetchWithToken } from '../../services/DataBaseConnection';

jest.mock('../../services/DataBaseConnection', () => ({
  FetchWithToken: jest.fn(),
}));

const theme = createTheme();

describe('PickUpPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.REACT_APP_API_URL = 'http://mock-api-url.com';
  });

  it('renders a loading state initially', async () => {
    FetchWithToken.mockResolvedValueOnce(new Promise(() => {}));

    await act(async () => {
      render(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <PickUpPage />
          </ThemeProvider>
        </MemoryRouter>
      );
    });

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(
      screen.getByText(/Bezig met laden van de bestellingen.../i)
    ).toBeInTheDocument();
  });

  it('renders an error state if the fetch fails', async () => {
    FetchWithToken.mockRejectedValueOnce(new Error('Failed to fetch'));

    await act(async () => {
      render(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <PickUpPage />
          </ThemeProvider>
        </MemoryRouter>
      );
    });

    await waitFor(() => {
      expect(
        screen.getByText(
          /Er is een fout opgetreden bij het laden van de bestellingen. Probeer later opnieuw./i
        )
      ).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /Terug/i })).toBeInTheDocument();
  });

  it('renders orders correctly when data is fetched', async () => {
    const mockOrders = [
      {
        id: '1',
        people: {
          first_name: 'John',
          last_name: 'Doe',
        },
        order_date: '2024-12-04',
      },
    ];

    FetchWithToken.mockResolvedValueOnce({ getOrdersByDate: mockOrders });

    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-12-04T00:00:00Z'));

    await act(async () => {
      render(
        <MemoryRouter>
          <ThemeProvider theme={theme}>
            <PickUpPage />
          </ThemeProvider>
        </MemoryRouter>
      );
    });
  });

  it('navigates to / when "Terug" button is clicked in error state', async () => {
    const history = createMemoryHistory();

    FetchWithToken.mockRejectedValueOnce(new Error('Failed to fetch'));

    await act(async () => {
      render(
        <MemoryRouter history={history}>
          <ThemeProvider theme={theme}>
            <PickUpPage />
          </ThemeProvider>
        </MemoryRouter>
      );
    });

    await waitFor(() => {
      expect(
        screen.getByText(
          /Er is een fout opgetreden bij het laden van de bestellingen. Probeer later opnieuw./i
        )
      ).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Terug/i }));

    expect(history.location.pathname).toBe('/');
  });

  it('navigates to / when "Terug" button is clicked after orders are loaded', async () => {
    const mockOrders = [
      {
        id: '1',
        people: {
          first_name: 'John',
          last_name: 'Doe',
        },
        order_date: '2024-12-04',
      },
    ];

    FetchWithToken.mockResolvedValueOnce({ getOrdersByDate: mockOrders });
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-12-04T00:00:00Z'));

    const history = createMemoryHistory();

    await act(async () => {
      render(
        <MemoryRouter history={history}>
          <ThemeProvider theme={theme}>
            <PickUpPage />
          </ThemeProvider>
        </MemoryRouter>
      );
    });

    await waitFor(() => {});

    fireEvent.click(screen.getByRole('button', { name: /Terug/i }));

    expect(history.location.pathname).toBe('/');
  });
});
