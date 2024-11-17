import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';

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
  const navigate = useNavigate();
  const theme = useTheme(); // Get the theme for accessing colors

  const handleLogin = (e) => {
    e.preventDefault();
    if (name === 'admin' && password === 'admin123') {
      onLogin('admin');
      navigate('/landing');
    } else if (name === 'user' && password === 'user123') {
      onLogin('user');
      navigate('/landing');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <LoginContainer>
      <Typography
        variant="h1"
        sx={{
          fontSize: '4rem',
          fontWeight: 'bold',
          mb: { xs: 5, sm: 10 },
          mt: { xs: 3, sm: 10 },
        }}
      >
        {/* Break down "Vzw Kompas" to style specific letters */}V
        <span style={{ color: theme.palette.secondary.main }}>z</span>w K
        <span style={{ color: theme.palette.secondary.main }}>o</span>mp
        <span style={{ color: theme.palette.secondary.main }}>a</span>s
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
            color="black"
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
            color="black"
          />
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            sx={{
              mt: 2,
              width: { xs: '100%', sm: '100%' },
              pt: 1.5,
              pb: 1.5,
            }}
          >
            Log In
          </Button>
        </form>
      </FormContainer>
    </LoginContainer>
  );
};

export default AdminLogin;
