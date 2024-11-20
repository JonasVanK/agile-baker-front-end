import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { Helmet } from 'react-helmet';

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

const AdminLogin = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const lowercaseUsername = name.toLowerCase(); // Ensure username is lowercase
      const response = await fetch(`${process.env.REACT_APP_API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: lowercaseUsername, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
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
      setError(err.message || 'Something went wrong');
    }
  };

  return (
    <LoginContainer>
      <Helmet>
        <title>Login | Vzw kompas</title>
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
            autoComplete="name"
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
            autoComplete="password"
          />
          {error && (
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          )}
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            sx={{ mt: 2 }}
          >
            Log In
          </Button>
        </form>
      </FormContainer>
    </LoginContainer>
  );
};

export default AdminLogin;
