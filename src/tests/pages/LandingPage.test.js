import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import LandingPage from '../../pages/LandingPage';

// Mock the useNavigate hook globally
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

describe('LandingPage', () => {
  let mockNavigate;

  beforeEach(() => {
    mockNavigate = require('react-router-dom').useNavigate;
    mockNavigate.mockClear(); // Clear previous calls to avoid interference
  });

  it('renders the header with correct text', () => {
    render(
      <Router>
        <LandingPage />
      </Router>
    );

    // Check the header text
    const header = screen.getByText(/Welcome to/i);
    expect(header).toBeInTheDocument();
    expect(header).toHaveTextContent('Vzw Kompas');
  });

  it('renders all navigation buttons', () => {
    render(
      <Router>
        <LandingPage />
      </Router>
    );

    // Verify all buttons are rendered with correct labels
    const buttons = [
      { name: /afhalen/i, path: '/afhalen' },
      { name: /bestelling/i, path: '/bestelling' },
      { name: /overzicht/i, path: '/overzicht' },
    ];

    buttons.forEach(({ name }) => {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    });
  });

  it('navigates correctly when buttons are clicked', () => {
    render(
      <Router>
        <LandingPage />
      </Router>
    );

    // Test navigation logic
    const buttons = [
      { name: /afhalen/i, path: '/afhalen' },
      { name: /bestelling/i, path: '/bestelling' },
      { name: /overzicht/i, path: '/overzicht' },
    ];

    buttons.forEach(({ name, path }) => {
      fireEvent.click(screen.getByRole('button', { name }));
      expect(mockNavigate).toHaveBeenCalledWith(path);
    });
  });

  it('handles navigation errors gracefully', () => {
    mockNavigate.mockImplementation(() => {
      throw new Error('Test navigation error');
    });

    render(
      <Router>
        <LandingPage />
      </Router>
    );

    // Click a button to trigger the navigation
    fireEvent.click(screen.getByRole('button', { name: /afhalen/i }));

    // No error should propagate; the app should still render properly
    expect(screen.getByText(/Welcome to/i)).toBeInTheDocument();
    // Verify the error is logged to the console
    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining('Navigation to /afhalen failed:')
    );
  });

  it('applies the correct styles', () => {
    const { container } = render(
      <Router>
        <LandingPage />
      </Router>
    );

    // Check if the container has the expected background
    expect(container.firstChild).toHaveStyle(
      'background-color: var(--mui-palette-background-default)'
    );

    // Check button width
    const buttons = screen.getAllByRole('button');
    buttons.forEach((button) => {
      expect(button).toHaveStyle('width: 75%');
    });
  });
});

