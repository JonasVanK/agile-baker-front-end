import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '../../components/ProductCard'; // Adjust path as necessary
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme();

describe('ProductCard', () => {
  const mockOrder = {
    client_name: 'John Doe',
  };

  const mockOnSelect = jest.fn();

  it('renders client name correctly', () => {
    render(
      <ThemeProvider theme={theme}>
        <ProductCard order={mockOrder} onSelect={mockOnSelect} />
      </ThemeProvider>
    );

    // Check if the client name is rendered correctly
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('renders the Selecteer button', () => {
    render(
      <ThemeProvider theme={theme}>
        <ProductCard order={mockOrder} onSelect={mockOnSelect} />
      </ThemeProvider>
    );

    // Check if the "Selecteer" button is present
    expect(
      screen.getByRole('button', { name: /Selecteer/i })
    ).toBeInTheDocument();
  });

  it('calls onSelect when the button is clicked', () => {
    render(
      <ThemeProvider theme={theme}>
        <ProductCard order={mockOrder} onSelect={mockOnSelect} />
      </ThemeProvider>
    );

    // Find the button and simulate a click
    const button = screen.getByRole('button', { name: /Selecteer/i });
    fireEvent.click(button);

    // Verify that onSelect was called once
    expect(mockOnSelect).toHaveBeenCalledTimes(1);
  });

  it('should have accessible elements', () => {
    render(
      <ThemeProvider theme={theme}>
        <ProductCard order={mockOrder} onSelect={mockOnSelect} />
      </ThemeProvider>
    );

    // Check that the client name is accessible by checking for the text
    expect(screen.getByText('John Doe')).toBeInTheDocument();

    // Check that the "Selecteer" button is accessible
    expect(
      screen.getByRole('button', { name: /Selecteer/i })
    ).toBeInTheDocument();
  });
});
