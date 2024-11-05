import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';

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
  width: '400px',
  padding: '20px',
});

const AdminLogin = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // Prevents default anchor behavior
    if (name === 'admin' && password === 'admin123') {
      onLogin('admin');
      navigate('/landing'); // Navigate to landing page for admin
    } else if (name === 'user' && password === 'user123') {
      onLogin('user');
      navigate('/landing'); // Navigate to landing page for users
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <LoginContainer>
      <Typography
        variant="h3"
        sx={{ fontWeight: 'bold', marginBottom: 10, marginTop: 10 }}
      >
        Vzw Kompas
      </Typography>

      <FormContainer>
        <TextField
          id="name"
          label="Name"
          variant="outlined"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Anchor-styled Button */}
        <Button
          component="a"
          href="/landing"
          onClick={handleLogin} // Call handleLogin on click
          variant="contained"
          sx={{ marginTop: 2, backgroundColor: '#673AB7', color: 'white' }}
          fullWidth
        >
          Log In
        </Button>
      </FormContainer>
    </LoginContainer>
  );
};

export default AdminLogin;
