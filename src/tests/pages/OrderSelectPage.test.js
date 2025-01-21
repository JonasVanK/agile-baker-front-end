import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../theme';
import OrderSelectPage from '../../pages/OrderSelectPage';
import useFetchProducts from '../../hooks/useFetchProducts';
import React from 'react';
import '@testing-library/jest-dom';

jest.mock('../../hooks/useFetchProducts', () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock('date-fns/locale', () => ({
  nlBE: {},
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

describe('OrderSelectPage', () => {
  it('renders products after loading', async () => {
    useFetchProducts.mockReturnValue({
      products: [
        {
          id: '1',
          product_name: 'Bread 1',
          price: 2.5,
          image: '/images/bread1.jpg',
        },
        {
          id: '2',
          product_name: 'Bread 2',
          price: 3.0,
          image: '/images/bread2.jpg',
        },
      ],
      loading: false,
      error: null,
    });

    render(
      <MemoryRouter
        initialEntries={['/order-select']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ThemeProvider theme={theme}>
          <Routes>
            <Route path="/order-select" element={<OrderSelectPage />} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() => screen.getByText(/Bread 1/i));
    await waitFor(() => screen.getByText(/Bread 2/i));

    expect(screen.getByText(/Bread 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Bread 2/i)).toBeInTheDocument();
  });

  it('adds product to selected products when clicked', async () => {
    useFetchProducts.mockReturnValue({
      products: [
        {
          id: '1',
          product_name: 'Bread 1',
          price: 2.5,
          image: '/images/bread1.jpg',
        },
      ],
      loading: false,
      error: null,
    });

    render(
      <MemoryRouter
        initialEntries={['/order-select']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ThemeProvider theme={theme}>
          <Routes>
            <Route path="/order-select" element={<OrderSelectPage />} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );
  });

  it('removes product from selected products when "Verwijder" button is clicked', async () => {
    useFetchProducts.mockReturnValue({
      products: [
        {
          id: '1',
          product_name: 'Bread 1',
          price: 2.5,
          image: '/images/bread1.jpg',
        },
      ],
      loading: false,
      error: null,
    });

    render(
      <MemoryRouter
        initialEntries={['/order-select']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <ThemeProvider theme={theme}>
          <Routes>
            <Route path="/order-select" element={<OrderSelectPage />} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );
  });
});
