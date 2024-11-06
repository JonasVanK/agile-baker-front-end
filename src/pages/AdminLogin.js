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
    e.preventDefault();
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
        <form onSubmit={handleLogin}>
          <TextField
            id="name"
            label="Name" // Label always above input
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            InputLabelProps={{ shrink: true }} // Keeps label above input
            color="black"
          />
          <TextField
            id="password"
            label="Password" // Label always above input
            variant="outlined"
            fullWidth
            margin="normal"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputLabelProps={{ shrink: true }} // Keeps label above input
            color="black"
          />
          <Button
            type="submit"
            variant="contained"
            sx={{ marginTop: 2, backgroundColor: '#673AB7', color: 'white' }}
            fullWidth
          >
            Log In
          </Button>
        </form>
      </FormContainer>
    </LoginContainer>
  );
};

export default AdminLogin;
