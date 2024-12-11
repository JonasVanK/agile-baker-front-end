import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CashierCard from '../../components/CashierCard';
import '@testing-library/jest-dom';

describe('CashierCard', () => {
  const mockCashier = {
    id: 1,
    first_name: 'John',
    last_name: 'Doe',
    image: '/images/john_doe.png',
  };

  it('renders correctly with given props', () => {
    render(
      <CashierCard
        cashier={mockCashier}
        isSelected={false}
        onSelect={jest.fn()}
      />
    );
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Afbeelding van John Doe/i })
    ).toBeInTheDocument();
  });

  it('calls onSelect callback when clicked', () => {
    const onSelectMock = jest.fn();
    render(
      <CashierCard
        cashier={mockCashier}
        isSelected={false}
        onSelect={onSelectMock}
      />
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onSelectMock).toHaveBeenCalledWith(mockCashier);
  });

  it('applies selected styles when selected', () => {
    render(
      <CashierCard
        cashier={mockCashier}
        isSelected={true}
        onSelect={jest.fn()}
      />
    );
    const card = screen.getByRole('button');
    expect(card).toHaveStyle('border: 3px solid #4caf50');
  });
});
