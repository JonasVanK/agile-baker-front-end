import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles'; // Import ThemeProvider and createTheme
import LandingPage from '../../pages/LandingPage';

// Mock navigate function
const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

// Create a default theme for testing
const theme = createTheme();

describe('LandingPage', () => {
  it('renders the LandingPage with correct content', () => {
    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          {' '}
          {/* Wrap in ThemeProvider */}
          <LandingPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Check if the title is rendered
    expect(screen.getByText(/Welcome to Vzw Kompas/i)).toBeInTheDocument();

    // Check the buttons
    expect(
      screen.getByRole('button', { name: /Afhalen/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Bestelling/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Overzicht/i })
    ).toBeInTheDocument();
  });

  it('navigates to the correct page when buttons are clicked', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <ThemeProvider theme={theme}>
          {' '}
          {/* Wrap in ThemeProvider */}
          <LandingPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Simulate button clicks
    fireEvent.click(screen.getByRole('button', { name: /Afhalen/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/afhalen');

    fireEvent.click(screen.getByRole('button', { name: /Bestelling/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/bestelling');

    fireEvent.click(screen.getByRole('button', { name: /Overzicht/i }));
    expect(mockNavigate).toHaveBeenCalledWith('/overzicht');
  });

  it('sets the correct title using Helmet', () => {
    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          {' '}
          {/* Wrap in ThemeProvider */}
          <LandingPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Check if the document title is updated by Helmet
    expect(document.title).toBe('Home | Vzw kompas');
  });

  it('has accessible buttons with proper labels', () => {
    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          {' '}
          {/* Wrap in ThemeProvider */}
          <LandingPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Check that the buttons have the correct aria-labels for accessibility
    expect(
      screen.getByRole('button', { name: /Go to Pick-Up Orders page/i })
    ).toHaveAttribute('aria-label', 'Go to Pick-Up Orders page');
    expect(
      screen.getByRole('button', { name: /Go to Create Order page/i })
    ).toHaveAttribute('aria-label', 'Go to Create Order page');
    expect(
      screen.getByRole('button', { name: /Go to Overview page/i })
    ).toHaveAttribute('aria-label', 'Go to Overview page');
  });
});
