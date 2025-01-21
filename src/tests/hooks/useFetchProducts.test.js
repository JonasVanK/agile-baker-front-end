import { render, act } from '@testing-library/react';
import useFetchProducts from '../../hooks/useFetchProducts'; // Adjust the path if needed
import { FetchWithToken } from '../../services/DataBaseConnection'; // Mock the fetch function
import React from 'react';

// Mock the FetchWithToken function to prevent actual API calls
jest.mock('../../services/DataBaseConnection', () => ({
  FetchWithToken: jest.fn(),
}));

describe('useFetchProducts', () => {
  afterEach(() => {
    jest.clearAllMocks(); // Clear mock data between tests
  });

  // Helper component to test the hook
  const TestComponent = ({ dayOfWeek, images }) => {
    const { products, loading, error } = useFetchProducts(dayOfWeek, images);
    return (
      <>
        <div data-testid="loading">{loading ? 'Loading...' : 'Loaded'}</div>
        <div data-testid="error">{error ? 'Error' : 'No Error'}</div>
        <div data-testid="products">{JSON.stringify(products)}</div>
      </>
    );
  };

  it('should initially set loading to true', () => {
    FetchWithToken.mockResolvedValue({
      getProductsByDayOfWeek: [],
    });

    const { getByTestId } = render(
      <TestComponent dayOfWeek="monday" images={[]} />
    );

    expect(getByTestId('loading').textContent).toBe('Loading...');
    expect(getByTestId('error').textContent).toBe('No Error');
    expect(getByTestId('products').textContent).toBe('[]');
  });

  it('should set error to true when fetch fails', async () => {
    FetchWithToken.mockRejectedValue(new Error('Failed to fetch'));

    const { getByTestId } = render(
      <TestComponent dayOfWeek="monday" images={[]} />
    );

    // Wait for the next update
    await act(async () => {
      await Promise.resolve();
    });

    expect(getByTestId('loading').textContent).toBe('Loaded');
    expect(getByTestId('error').textContent).toBe('Error');
    expect(getByTestId('products').textContent).toBe('[]');
  });

  it('should return products when fetch is successful', async () => {
    const mockProducts = [
      {
        id: 1,
        product_name: 'Bread',
        price: 2.5,
        day_of_week: 'monday',
        image: '/images/bread1.jpg',
      },
      {
        id: 2,
        product_name: 'Cake',
        price: 3.0,
        day_of_week: 'monday',
        image: '/images/bread2.jpg',
      },
    ];

    const mockImages = ['/images/bread1.jpg', '/images/bread2.jpg'];
    FetchWithToken.mockResolvedValue({
      getProductsByDayOfWeek: mockProducts,
    });

    const { getByTestId } = render(
      <TestComponent dayOfWeek="monday" images={mockImages} />
    );

    // Wait for the next update
    await act(async () => {
      await Promise.resolve();
    });

    expect(getByTestId('loading').textContent).toBe('Loaded');
    expect(getByTestId('error').textContent).toBe('No Error');
    expect(getByTestId('products').textContent).toBe(
      JSON.stringify(
        mockProducts.map((product, index) => ({
          ...product,
          image: mockImages[index % mockImages.length],
        }))
      )
    );
  });

  it('should refetch when the dayOfWeek changes', async () => {
    const mockImages = ['/images/bread1.jpg', '/images/bread1.jpg'];
    const mockMondayProducts = [
      {
        id: 1,
        product_name: 'Bread',
        price: 2.5,
        day_of_week: 'monday',
        image: '/images/bread1.jpg',
      },
    ];
    const mockTuesdayProducts = [
      {
        id: 2,
        product_name: 'Cake',
        price: 3.0,
        day_of_week: 'tuesday',
        image: '/images/bread1.jpg',
      },
    ];

    FetchWithToken.mockResolvedValueOnce({
      getProductsByDayOfWeek: mockMondayProducts,
    }).mockResolvedValueOnce({
      getProductsByDayOfWeek: mockTuesdayProducts,
    });

    const { getByTestId, rerender } = render(
      <TestComponent dayOfWeek="monday" images={mockImages} />
    );

    // Wait for the initial fetch
    await act(async () => {
      await Promise.resolve();
    });

    expect(getByTestId('products').textContent).toBe(
      JSON.stringify(
        mockMondayProducts.map((product, index) => ({
          ...product,
          image: mockImages[index % mockImages.length],
        }))
      )
    );

    // Rerender the component with a new dayOfWeek
    rerender(<TestComponent dayOfWeek="tuesday" images={mockImages} />);

    // Wait for the next fetch
    await act(async () => {
      await Promise.resolve();
    });

    expect(getByTestId('products').textContent).toBe(
      JSON.stringify(
        mockTuesdayProducts.map((product, index) => ({
          ...product,
          image: mockImages[index % mockImages.length],
        }))
      )
    );
  });

  it('should return empty array when no products are found', async () => {
    FetchWithToken.mockResolvedValue({
      getProductsByDayOfWeek: [],
    });

    const { getByTestId } = render(
      <TestComponent dayOfWeek="monday" images={[]} />
    );

    await act(async () => {
      await Promise.resolve();
    });

    expect(getByTestId('products').textContent).toBe('[]');
  });
});
