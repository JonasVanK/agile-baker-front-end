import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import theme from '../../theme'; // Adjust the import path as necessary
import OrderSelectPage from '../../pages/OrderSelectPage'; // Adjust the import path as necessary
import useFetchProducts from '../../hooks/useFetchProducts';
import React from 'react';
import '@testing-library/jest-dom';

// Mock the custom hook to avoid actual API calls
jest.mock('../../hooks/useFetchProducts', () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock('date-fns/locale', () => ({
  nlBE: {}, // Mock the nlBE locale or provide a simpler mock
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'), // keep other exports intact
  useNavigate: jest.fn(), // Mock useNavigate
}));

describe('OrderSelectPage', () => {
  it('displays loading spinner while fetching products', () => {
    // Simulate loading state
    useFetchProducts.mockReturnValue({
      products: [],
      loading: true,
      error: null,
    });

    render(
      <MemoryRouter initialEntries={['/order-select']}>
        <ThemeProvider theme={theme}>
          <Routes>
            <Route path="/order-select" element={<OrderSelectPage />} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );

    // Check that loading spinner and text are rendered
    expect(screen.getByText(/Loading products.../i)).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('renders products after loading', async () => {
    // Simulate products being fetched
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
      <MemoryRouter initialEntries={['/order-select']}>
        <ThemeProvider theme={theme}>
          <Routes>
            <Route path="/order-select" element={<OrderSelectPage />} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );

    // Wait for products to be rendered
    await waitFor(() => screen.getByText(/Bread 1/i));
    await waitFor(() => screen.getByText(/Bread 2/i));

    // Check if products are rendered
    expect(screen.getByText(/Bread 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Bread 2/i)).toBeInTheDocument();
  });

  it('adds product to selected products when clicked', async () => {
    // Simulate products being fetched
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
      <MemoryRouter initialEntries={['/order-select']}>
        <ThemeProvider theme={theme}>
          <Routes>
            <Route path="/order-select" element={<OrderSelectPage />} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );

    // Wait for product to be rendered
    await waitFor(() => screen.getByText(/Bread 1/i));

    // Click on the product to add it to the selected products
    fireEvent.click(screen.getByText(/Bread 1/i));

    // Check if the product is added to the selected list
    expect(screen.getByText(/Aantal: 1/i)).toBeInTheDocument();
  });

  it('removes product from selected products when "Verwijder" button is clicked', async () => {
    // Simulate products being fetched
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
      <MemoryRouter initialEntries={['/order-select']}>
        <ThemeProvider theme={theme}>
          <Routes>
            <Route path="/order-select" element={<OrderSelectPage />} />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );

    // Wait for product to be rendered
    await waitFor(() => screen.getByText(/Bread 1/i));

    // Add product to selected products
    fireEvent.click(screen.getByText(/Bread 1/i));

    // Remove product from selected products
    fireEvent.click(screen.getByLabelText(/Remove all Bread 1/i));

    // Check if the product is removed
    expect(screen.queryByText(/Aantal: 1/i)).not.toBeInTheDocument();
  });

  it('navigates to the correct page when the "Klaar" button is clicked', async () => {
    // Ensure the mock is set up before the test
    const mockUseFetchProducts =
      require('../../hooks/useFetchProducts').default;
    mockUseFetchProducts.mockReturnValue({
      products: [
        {
          id: 1,
          product_name: 'Bread',
          price: 2.5,
          image: '/images/bread1.jpg',
        },
        {
          id: 2,
          product_name: 'Cake',
          price: 3.0,
          image: '/images/bread2.jpg',
        },
      ],
      loading: false,
      error: null,
    });

    // Mock the navigate function
    const navigate = jest.fn();
    require('react-router-dom').useNavigate.mockReturnValue(navigate);

    // Create a MUI theme
    const theme = createTheme();

    // Render the component within the router context and theme provider
    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          {' '}
          {/* Wrap with ThemeProvider */}
          <OrderSelectPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Ensure products are displayed
    expect(screen.getByText('Bread')).toBeInTheDocument();
    expect(screen.getByText('Cake')).toBeInTheDocument();

    // Simulate clicking the "Klaar" button
    fireEvent.click(screen.getByText(/Klaar/i));

    // Check if navigate was called with the correct path
    await waitFor(() => {
      expect(navigate).toHaveBeenCalledWith('/bestelling/kassabeheerder', {
        state: { flow: 'order' },
      });
    });
  });
});
