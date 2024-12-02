import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AccessibilityStatementPage from '../../pages/AccessibilityStatementPage';
import { Helmet } from 'react-helmet';

describe('AccessibilityStatementPage', () => {
  it('renders the page title correctly', () => {
    render(
      <MemoryRouter>
        <AccessibilityStatementPage />
      </MemoryRouter>
    );
    expect(
      screen.getByRole('heading', { name: /toegankelijkheidsverklaring/i })
    ).toBeInTheDocument();
  });

  it('contains the correct metadata', () => {
    render(
      <MemoryRouter>
        <AccessibilityStatementPage />
      </MemoryRouter>
    );
    const helmet = Helmet.peek();
    expect(helmet.title).toBe('Accessibility Statement | Vzw Kompas');
  });

  it('renders all sections correctly', () => {
    render(
      <MemoryRouter>
        <AccessibilityStatementPage />
      </MemoryRouter>
    );

    const sections = [
      'Nalevingsstatus',
      'Interne en externe audits',
      'Contactgegevens',
      'Verbeteringsplan',
      'Herzieningen',
    ];

    sections.forEach((section) =>
      expect(
        screen.getByRole('heading', { name: new RegExp(section, 'i') })
      ).toBeInTheDocument()
    );
  });

  it('validates "Terug" button navigates correctly', () => {
    const mockNavigate = jest.fn();
    jest.mock('react-router-dom', () => ({
      useNavigate: () => mockNavigate,
    }));

    render(
      <MemoryRouter>
        <AccessibilityStatementPage />
      </MemoryRouter>
    );

    const backButton = screen.getByRole('button', {
      name: /terug naar de vorige pagina/i,
    });
    fireEvent.click(backButton);
    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it('validates external links', () => {
    render(
      <MemoryRouter>
        <AccessibilityStatementPage />
      </MemoryRouter>
    );

    const externalLinks = screen.getAllByRole('link');
    externalLinks.forEach((link) => {
      expect(link).toHaveAttribute('href');
      expect(link).toHaveAttribute('target', '_blank');
    });
  });
});
