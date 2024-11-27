import { render, screen, fireEvent } from '@testing-library/react';
import OrderStartPage from '../../pages/OrderStartPage';
import { MemoryRouter } from 'react-router-dom';
import React from 'react';

jest.mock('../../components/WeekPicker', () => {
  const WeekPicker = ({ onDaySelect }) => (
    <button
      onClick={() => onDaySelect(new Date('2024-11-25'))}
      data-testid="week-picker"
    >
      Select Date
    </button>
  );
  return WeekPicker;
});

describe('OrderStartPage', () => {
  it('renders the order start page form', () => {
    render(
      <MemoryRouter>
        <OrderStartPage />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/Naam klant/i)).toBeInTheDocument();
    expect(screen.getByTestId('week-picker')).toBeInTheDocument();
    expect(screen.getByText(/Klaar/i)).toBeInTheDocument();
  });

  it('shows errors if form is submitted with empty fields', () => {
    render(
      <MemoryRouter>
        <OrderStartPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/Klaar/i));
    expect(
      screen.getByText(/Vul de naam van de klant in/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Duid een datum aan/i)).toBeInTheDocument();
  });

  it('navigates to the product selection page on successful form submission', () => {
    const mockNavigate = jest.fn();
    jest.mock('react-router-dom', () => ({
      useNavigate: () => mockNavigate,
    }));

    render(
      <MemoryRouter>
        <OrderStartPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Naam klant/i), {
      target: { value: 'Test User' },
    });
    fireEvent.click(screen.getByTestId('week-picker'));
    fireEvent.click(screen.getByText(/Klaar/i));

    expect(mockNavigate).toHaveBeenCalledWith('/bestelling/selecteer');
  });
});

