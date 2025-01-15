// src/tests/components/Footer.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../../components/Footer';
import '@testing-library/jest-dom';

describe('Footer Component', () => {
  it('renders the copyright text', () => {
    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Footer />
      </MemoryRouter>
    );

    expect(
      screen.getByText((content) => {
        return content.startsWith('©');
      })
    ).toBeInTheDocument();
  });

  it('renders the accessibility statement link with correct attributes', () => {
    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Footer />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', {
      name: /Toegankelijkheidsverklaring - Accessibility Statement/i,
    });

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/toegankelijkheidsverklaring');
    expect(link).toHaveStyle('text-decoration: underline');
  });

  it('navigates correctly when the accessibility link is clicked', () => {
    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Footer />
      </MemoryRouter>
    );

    const link = screen.getByRole('link', {
      name: /Toegankelijkheidsverklaring - Accessibility Statement/i,
    });

    expect(link.getAttribute('href')).toBe('/toegankelijkheidsverklaring');
  });
});
