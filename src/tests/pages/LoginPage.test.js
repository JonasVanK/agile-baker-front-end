import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginPage from '../../pages/LoginPage';
import { BrowserRouter as Router } from 'react-router-dom';

jest.mock('jwt-decode', () => jest.fn(() => ({ isAdmin: true })));

describe('LoginPage', () => {
  const mockOnLogin = jest.fn();

  beforeEach(() => {
    mockOnLogin.mockClear();
  });

  it('renders login form', () => {
    render(
      <Router>
        <LoginPage onLogin={mockOnLogin} />
      </Router>
    );
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /log in/i })).toBeInTheDocument();
  });

  it('shows validation errors for empty fields', async () => {
    render(
      <Router>
        <LoginPage onLogin={mockOnLogin} />
      </Router>
    );
    fireEvent.click(screen.getByRole('button', { name: /log in/i }));

    await waitFor(() =>
      expect(screen.getByText("Username can't be empty.")).toBeInTheDocument()
    );
    expect(screen.getByText("Password can't be empty.")).toBeInTheDocument();
  });

  it('handles successful login', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ accessToken: 'fakeToken' }),
      })
    );

    render(
      <Router>
        <LoginPage onLogin={mockOnLogin} />
      </Router>
    );

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'admin' },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'password123' },
    });

    fireEvent.click(screen.getByRole('button', { name: /log in/i }));

    await waitFor(() =>
      expect(mockOnLogin).toHaveBeenCalledWith({ user: 'admin' })
    );
  });

  it('handles login failure', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false }));

    render(
      <Router>
        <LoginPage onLogin={mockOnLogin} />
      </Router>
    );

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'wrongUser' },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'wrongPassword' },
    });

    fireEvent.click(screen.getByRole('button', { name: /log in/i }));

    await waitFor(() =>
      expect(
        screen.getByText(/invalid username or password/i)
      ).toBeInTheDocument()
    );
  });
});
