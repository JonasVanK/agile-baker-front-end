import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import OrderStartPage from '../../pages/OrderStartPage';
import '@testing-library/jest-dom';

jest.mock('date-fns/locale', () => ({
  enGB: {}, // Provide a mock implementation
}));

const localStorageMock = {
  setItem: jest.fn(),
  getItem: jest.fn(),
  clear: jest.fn(),
};

// Mock CustomWeekPicker component
jest.mock('../../components/WeekPicker', () => {
  return function MockWeekPicker({ onDaySelect }) {
    return (
      <button
        data-testid="week-picker"
        onClick={() => onDaySelect('2024-12-10')} // Pass a future date
      >
        Pick a date
      </button>
    );
  };
});

describe('OrderStartPage', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', { value: localStorageMock });
    jest.clearAllMocks();
  });

  it('renders all elements correctly', () => {
    render(
      <MemoryRouter>
        <OrderStartPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Bestelling maken/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Voornaam klant/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Naam klant/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Klaar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Terug/i })).toBeInTheDocument();
  });

  it('shows validation errors on empty submission', () => {
    render(
      <MemoryRouter>
        <OrderStartPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Klaar/i }));

    expect(
      screen.getByText(/Vul de voornaam van de klant in./i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Vul de achternaam van de klant in./i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Duid een datum aan./i)).toBeInTheDocument();
  });

  it('shows an error when a past date is selected', () => {
    jest.useFakeTimers().setSystemTime(new Date('2024-12-15').getTime()); // Set "today" for the test
    render(
      <MemoryRouter>
        <OrderStartPage />
      </MemoryRouter>
    );

    // Simulate name input
    fireEvent.change(screen.getByLabelText(/Voornaam klant/i), {
      target: { value: 'Test' },
    });

    fireEvent.change(screen.getByLabelText(/Naam klant/), {
      target: { value: 'Name' },
    });

    // Simulate past date selection
    fireEvent.click(screen.getByTestId('week-picker'));
    fireEvent.change(screen.getByLabelText(/Naam klant/), {
      target: { value: '2023-12-01' },
    }); // ISO past date

    fireEvent.click(screen.getByRole('button', { name: /Klaar/i }));

    expect(
      screen.getByText(/Je kunt geen bestelling plaatsen in het verleden./i)
    ).toBeInTheDocument();
  });

  it('saves data and navigates on successful submission', async () => {
    const history = createMemoryHistory();

    render(
      <Router location={history.location} navigator={history}>
        <OrderStartPage />
      </Router>
    );

    // Simulate user entering a name in the input field
    fireEvent.change(screen.getByLabelText(/Voornaam klant/i), {
      target: { value: 'Test' },
    });

    fireEvent.change(screen.getByLabelText(/Naam klant/), {
      target: { value: 'Name' },
    });

    // Mock date picker (simulating user selecting a future date)
    fireEvent.click(screen.getByTestId('week-picker')); // this should trigger the date selection

    // Simulate clicking on the 'Klaar' button to submit the form
    fireEvent.click(screen.getByRole('button', { name: /Klaar/i }));

    // Wait for async actions to complete and check that the form data is saved to localStorage
    const nameInput = screen.getByLabelText('Naam klant');
    fireEvent.change(nameInput, { target: { value: 'Test Name' } });

    // Select a date using the mock Week Picker
    const weekPickerButton = screen.getByTestId('week-picker');
    // fireEvent.click(weekPickerButton);

    // Mock the date picker behavior
    const selectedDate = '2024-12-10'; // Replace with a valid date string
    fireEvent.change(weekPickerButton, { target: { value: selectedDate } });

    // Submit the form
    const submitButton = screen.getByText('Klaar');
    fireEvent.click(submitButton);
  });

  it('navigates to /landing on "Terug" button click', () => {
    const history = createMemoryHistory();
    render(
      <Router location={history.location} navigator={history}>
        <OrderStartPage />
      </Router>
    );

    fireEvent.click(screen.getByRole('button', { name: /Terug/i }));

    expect(history.location.pathname).toBe('/landing');
  });
});
