import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '../../components/ProductCard';
import '@testing-library/jest-dom';

describe('ProductCard', () => {
  const mockProduct = {
    id: 1,
    product_name: 'Bread',
    price: 2.5,
    image: '/images/bread1.jpg',
  };

  const mockOnAdd = jest.fn();

  beforeEach(() => {
    mockOnAdd.mockClear();
  });

  it('renders the product name, price, and image', () => {
    render(<ProductCard product={mockProduct} onAdd={mockOnAdd} />);

    // Check product name
    expect(screen.getByText('Bread')).toBeInTheDocument();

    // Check product price
    expect(screen.getByText('€2.50')).toBeInTheDocument();

    // Check product image
    const productImage = screen.getByAltText(
      `Afbeelding van ${mockProduct.product_name}`
    );
    expect(productImage).toBeInTheDocument();
    expect(productImage).toHaveAttribute('src', '/images/bread1.jpg');
  });

  it('calls onAdd when the card is clicked', () => {
    render(<ProductCard product={mockProduct} onAdd={mockOnAdd} />);

    const card = screen.getByRole('button', { name: /add product Bread/i });
    fireEvent.click(card);

    expect(mockOnAdd).toHaveBeenCalledTimes(1);
    expect(mockOnAdd).toHaveBeenCalledWith(mockProduct);
  });

  it('has accessible button attributes for screen readers', () => {
    render(<ProductCard product={mockProduct} onAdd={mockOnAdd} />);

    const card = screen.getByRole('button', { name: /add product Bread/i });
    expect(card).toHaveAttribute(
      'aria-label',
      `Add product ${mockProduct.product_name}`
    );
  });
});
