import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import OrderStartPage from '../../pages/OrderStartPage';

describe('OrderStartPage', () => {
  it('renders the page with input fields and buttons', () => {
    render(
      <Router>
        <OrderStartPage />
      </Router>
    );

    expect(screen.getByText(/Bestelling maken/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Naam klant/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /klaar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /terug/i })).toBeInTheDocument();
  });

  it('shows an error if the name field is empty and submit is clicked', async () => {
    render(
      <Router>
        <OrderStartPage />
      </Router>
    );

    fireEvent.click(screen.getByRole('button', { name: /klaar/i }));
    expect(
      await screen.findByText(/vul de naam van de klant in/i)
    ).toBeInTheDocument();
  });

  it('shows an error if no date is selected and submit is clicked', async () => {
    render(
      <Router>
        <OrderStartPage />
      </Router>
    );

    fireEvent.change(screen.getByLabelText(/Naam klant/i), {
      target: { value: 'John Doe' },
    });
    fireEvent.click(screen.getByRole('button', { name: /klaar/i }));

    expect(await screen.findByText(/duid een datum aan/i)).toBeInTheDocument();
  });

  it('stores name and date in localStorage and navigates when valid', async () => {
    const mockNavigate = jest.fn();
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }));

    render(
      <Router>
        <OrderStartPage />
      </Router>
    );

    fireEvent.change(screen.getByLabelText(/Naam klant/i), {
      target: { value: 'Jane Doe' },
    });

    // Simulate picking a day
    fireEvent.click(screen.getByText('Woensdag'));

    fireEvent.click(screen.getByRole('button', { name: /klaar/i }));

    await waitFor(() => {
      expect(localStorage.getItem('name')).toBe('Jane Doe');
      expect(localStorage.getItem('date')).toBeDefined(); // Ensures a date is set
      expect(localStorage.getItem('day')).toBeDefined(); // Ensures the day is set
    });

    expect(mockNavigate).toHaveBeenCalledWith('/bestelling/selecteer');
  });

  it('navigates back to the landing page when "Terug" is clicked', () => {
    const mockNavigate = jest.fn();
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => mockNavigate,
    }));

    render(
      <Router>
        <OrderStartPage />
      </Router>
    );

    fireEvent.click(screen.getByRole('button', { name: /terug/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/landing');
  });
});

