import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '../../components/ProductCard';
import '@testing-library/jest-dom';

describe('ProductCard', () => {
  const mockProduct = {
    product_name: 'Test Product',
    price: 19.99,
    image: '/test-image.jpg',
  };

  const mockOnAdd = jest.fn();

  it('renders product image correctly', () => {
    render(<ProductCard product={mockProduct} onAdd={mockOnAdd} />);
    const image = screen.getByAltText(/Afbeelding van Test Product/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', '/test-image.jpg');
  });

  it('displays product name and price', () => {
    render(<ProductCard product={mockProduct} onAdd={mockOnAdd} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('€19.99')).toBeInTheDocument();
  });

  it('handles onAdd function when clicked', () => {
    render(<ProductCard product={mockProduct} onAdd={mockOnAdd} />);
    const cardAction = screen.getByRole('button'); // CardActionArea is rendered as a button by default
    fireEvent.click(cardAction);
    expect(mockOnAdd).toHaveBeenCalledTimes(1);
    expect(mockOnAdd).toHaveBeenCalledWith(mockProduct);
  });

  it('has accessible elements', () => {
    render(<ProductCard product={mockProduct} onAdd={mockOnAdd} />);
    expect(
      screen.getByRole('img', { name: /Afbeelding van Test Product/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('€19.99')).toBeInTheDocument();
  });
});
