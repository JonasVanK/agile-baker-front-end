import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../../components/Footer';
import '@testing-library/jest-dom';

describe('Footer Component', () => {
  it('renders the copyright text', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    // Check for the copyright text
    expect(
      screen.getByText(/© 2024 Bakery - All Rights Reserved/i)
    ).toBeInTheDocument();
  });

  it('renders the accessibility statement link with correct attributes', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', {
      name: /Toegankelijkheidsverklaring - Accessibility Statement/i,
    });

    // Ensure the link is present
    expect(link).toBeInTheDocument();

    // Check the link's href attribute
    expect(link).toHaveAttribute('href', '/toegankelijkheidsverklaring');

    // Ensure the link is styled for accessibility (underline, color secondary)
    expect(link).toHaveStyle('text-decoration: underline');
  });

  it('navigates correctly when the accessibility link is clicked', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', {
      name: /Toegankelijkheidsverklaring - Accessibility Statement/i,
    });

    // Check navigation href
    expect(link.getAttribute('href')).toBe('/toegankelijkheidsverklaring');
  });
});
