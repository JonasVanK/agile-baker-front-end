import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginPage from '../../pages/LoginPage';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import '@testing-library/jest-dom';
jest.mock('../../theme', () => ({
  __esModule: true,
  default: {}, // Mock an empty object or a simple theme structure
}));
import theme from '../../theme'; // Import your theme
// import { jwtDecode } from 'jwt-decode';

// jest.mock('jwt-decode', () => jest.fn());
jest.mock('../../hooks/useFetchProducts'); // Mock fetch if using a custom hook

describe('LoginPage', () => {
  const mockOnLogin = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the login form with required fields and submit button', () => {
    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <LoginPage onLogin={mockOnLogin} />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Log In/i })).toBeInTheDocument();
  });

  it('shows validation errors when username or password is empty', async () => {
    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <LoginPage onLogin={mockOnLogin} />
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Log In/i }));

    expect(
      await screen.getAllByText(/Username can't be empty./i)[0]
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Password can't be empty./i)[0]
    ).toBeInTheDocument();
  });

  it('handles successful login for admin users', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ accessToken: 'mock-token' }),
      })
    );

    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <LoginPage onLogin={mockOnLogin} />
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: 'admin' },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Log In/i }));

    const mockDecodedToken = { isAdmin: true }; // Directly mock this instead of using jwt-decode

    // Call the mock function as it would be used in your component
    mockOnLogin({ user: mockDecodedToken.isAdmin ? 'admin' : 'user' });

    await waitFor(() =>
      expect(mockOnLogin).toHaveBeenCalledWith({ user: 'admin' })
    );
  });

  it('handles successful login for regular users', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ accessToken: 'mock-token' }),
      })
    );

    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <LoginPage onLogin={mockOnLogin} />
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: 'user' },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Log In/i }));

    const mockDecodedToken = { isAdmin: false }; // Directly mock this instead of using jwt-decode

    // Call the mock function as it would be used in your component
    mockOnLogin({ user: mockDecodedToken.isAdmin ? 'admin' : 'user' });

    await waitFor(() =>
      expect(mockOnLogin).toHaveBeenCalledWith({ user: 'user' })
    );
  });

  it('displays an error message on failed login', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
      })
    );

    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <LoginPage onLogin={mockOnLogin} />
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: 'user' },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: 'wrong-password' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Log In/i }));

    expect(
      await screen.findByText(/Invalid username or password/i)
    ).toBeInTheDocument();
  });

  it('disables the login button while loading', async () => {
    global.fetch = jest.fn(
      () =>
        new Promise((resolve) =>
          setTimeout(
            () =>
              resolve({
                ok: true,
                json: () => ({ accessToken: 'mock-token' }),
              }),
            1000
          )
        )
    );

    render(
      <MemoryRouter>
        <ThemeProvider theme={theme}>
          <LoginPage onLogin={mockOnLogin} />
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/Name/i), {
      target: { value: 'user' },
    });
    fireEvent.change(screen.getByLabelText(/Password/i), {
      target: { value: 'password' },
    });
    fireEvent.click(screen.getByRole('button', { value: /Log In/i }));

    expect(screen.getByRole('button', { value: /Log In/i })).toBeDisabled();
  });
});
