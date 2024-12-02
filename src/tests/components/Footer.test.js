import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from '../../components/Footer';
import '@testing-library/jest-dom';

describe('Footer', () => {
  it('renders the footer text correctly', () => {
    render(<Footer />);
    expect(screen.getByText(/© 2024 Vzw Kompas/i)).toBeInTheDocument();
  });

  it('contains the link to the accessibility statement', () => {
    render(<Footer />);
    const link = screen.getByRole('link', {
      name: /toegankelijkheidsverklaring/i,
    });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/toegankelijkheidsverklaring');
  });

  it('renders all expected links', () => {
    render(<Footer />);
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0); // To ensure at least one link exists
  });
});
