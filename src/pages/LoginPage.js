// src/pages/LoginPage.js
import React, { useState, useCallback } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  CircularProgress,
  Alert,
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { Helmet } from 'react-helmet';

const IsNull = (input) =>
  input === null || input === undefined || input.trim() === '';

const LoginContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#ffffff',
});

const FormContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  maxWidth: '400px',
  padding: '20px',
});

const LoginPage = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = useCallback(
    async (e) => {
      e.preventDefault();
      setError('');
      setValidationErrors([]);
      setLoading(true);

      // Frontend validation
      const errors = [];
      if (IsNull(name)) errors.push("Username can't be empty.");
      if (IsNull(password)) errors.push("Password can't be empty.");

      if (errors.length > 0) {
        setValidationErrors(errors);
        setLoading(false);
        return;
      }

      try {
        const lowercaseUsername = name.toLowerCase();
        const response = await fetch(`${process.env.REACT_APP_API_URL}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ username: lowercaseUsername, password }),
        });

        if (!response.ok) {
          throw new Error('Invalid username or password');
        }

        const { accessToken } = await response.json();
        const decodedToken = jwtDecode(accessToken);

        localStorage.setItem('accessToken', accessToken);

        if (decodedToken.isAdmin) {
          onLogin({ user: 'admin' });
          navigate('/landing');
        } else {
          onLogin({ user: 'user' });
          navigate('/landing');
        }
      } catch (err) {
        setError(err.message || 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    },
    [name, password, onLogin, navigate]
  );

  return (
    <LoginContainer>
      <Helmet>
        <title>Login | Vzw Kompas</title>
      </Helmet>
      <Typography
        variant="h1"
        sx={{
          fontSize: '4rem',
          fontWeight: 'bold',
          mb: { xs: 5, sm: 10 },
          mt: { xs: 3, sm: 10 },
        }}
      >
        Vzw <span style={{ color: '#6200ee' }}>Kompas</span>
      </Typography>

      <FormContainer>
        <form onSubmit={handleLogin}>
          <TextField
            id="name"
            label="Name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            color="secondary"
            autoComplete="username"
            error={validationErrors.some((err) => err.includes('Username'))}
            helperText={
              validationErrors.find((err) => err.includes('Username')) || ''
            }
          />
          <TextField
            id="password"
            label="Password"
            variant="outlined"
            fullWidth
            margin="normal"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            color="secondary"
            autoComplete="current-password"
            error={validationErrors.some((err) => err.includes('Password'))}
            helperText={
              validationErrors.find((err) => err.includes('Password')) || ''
            }
          />
          {error && (
            <Typography color="error" variant="body2" role="alert">
              {error}
            </Typography>
          )}
          {validationErrors.length > 0 && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {validationErrors.map((err, index) => (
                <Typography key={index}>{err}</Typography>
              ))}
            </Alert>
          )}
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Log In'
            )}
          </Button>
        </form>
      </FormContainer>
    </LoginContainer>
  );
};

export default LoginPage;
