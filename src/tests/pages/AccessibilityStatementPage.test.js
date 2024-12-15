import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AccessibilityStatementPage from '../../pages/AccessibilityStatementPage';
import { Helmet } from 'react-helmet';
import '@testing-library/jest-dom';
import { createMemoryHistory } from 'history';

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
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => jest.fn(),
    }));
    const history = createMemoryHistory();

    render(
      <MemoryRouter>
        <AccessibilityStatementPage />
      </MemoryRouter>
    );

    const backButton = screen.getByRole('button', {
      name: /terug naar de vorige pagina/i,
    });
    fireEvent.click(backButton);
    expect(history.location.pathname).toBe('/');
  });

  it('renders external links with correct attributes', () => {
    render(
      <MemoryRouter>
        <AccessibilityStatementPage />
      </MemoryRouter>
    );

    const externalLinks = [
      {
        href: 'https://www.bakkerij.pjotrbrunain.ikdoeict.be',
        text: 'https://www.bakkerij.pjotrbrunain.ikdoeict.be',
      },
      { href: 'https://validator.w3.org/', text: 'W3C Validator' },
      {
        href: 'mailto:luca.vandenweghe@student.odisee.be',
        text: 'luca.vandenweghe@student.odisee.be',
      },
      { href: 'mailto:info@kompass.be', text: 'info@kompass.be' },
    ];

    externalLinks.forEach(({ href, text }) => {
      const link = screen.getByRole('link', { name: text });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', href);
    });
  });

  it('displays all improvement plan items', () => {
    render(
      <MemoryRouter>
        <AccessibilityStatementPage />
      </MemoryRouter>
    );

    const improvementItems = [
      /implementatie van jwt-authenticatie/i,
      /visueel toegankelijk dashboard/i,
      /optimalisatie van de/i,
      /gestructureerde data/i,
      /compatibiliteit met desktop, tablet en mobiel/i,
    ];

    improvementItems.forEach((item) =>
      expect(screen.getByText(item)).toBeInTheDocument()
    );
  });
});
