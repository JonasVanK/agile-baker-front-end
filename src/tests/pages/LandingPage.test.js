import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles'; // Import ThemeProvider and createTheme
import LandingPage from '../../pages/LandingPage';
import '@testing-library/jest-dom';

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
    expect(
      screen.getByText((content, element) => {
        const hasText = (node) => node.textContent === 'Welcome to Vzw Kompas';
        const node = element?.closest('h1'); // Check the parent `h1` element
        return hasText(element) && node !== null;
      })
    ).toBeInTheDocument();

    // Check the buttons
    expect(
      screen.getByRole('button', { name: 'Go to Pick-Up Orders page' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Go to Create Order page' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Go to Overview page' })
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
    fireEvent.click(
      screen.getByRole('button', { name: 'Go to Pick-Up Orders page' })
    );
    expect(mockNavigate).toHaveBeenCalledWith('/afhalen');

    fireEvent.click(
      screen.getByRole('button', { name: 'Go to Create Order page' })
    );
    expect(mockNavigate).toHaveBeenCalledWith('/bestelling');

    fireEvent.click(
      screen.getByRole('button', { name: 'Go to Overview page' })
    );
    expect(mockNavigate).toHaveBeenCalledWith('/overzicht');
  });

  it('sets the correct title using Helmet', async () => {
    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <LandingPage />
        </ThemeProvider>
      </MemoryRouter>
    );

    // Wait for Helmet to update the document title
    await waitFor(() => {
      expect(document.title).toBe('Home | Vzw kompas');
    });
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
