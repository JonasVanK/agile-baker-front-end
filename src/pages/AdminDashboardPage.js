// src/pages/AdminDashboardPage.js
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  TextField,
  Alert,
} from '@mui/material';
import { styled } from '@mui/system';
import { Helmet } from 'react-helmet';

const CheckPasswordIsSafe = (
  input,
  minLength = 8,
  maxLength = 64,
  needsSpecialCharacter = true,
  needsUpperCaseCharacter = true,
  needsLowerCaseCharacter = true,
  needsNumberCharacter = true
) => {
  const errors = [];
  if (input.length < minLength)
    errors.push(`Password must be at least ${minLength} characters.`);
  if (input.length > maxLength)
    errors.push(`Password must be no more than ${maxLength} characters.`);
  if (needsLowerCaseCharacter && !/[a-z]/.test(input))
    errors.push('Password must include at least one lowercase letter.');
  if (needsUpperCaseCharacter && !/[A-Z]/.test(input))
    errors.push('Password must include at least one uppercase letter.');
  if (needsNumberCharacter && !/[0-9]/.test(input))
    errors.push('Password must include at least one number.');
  if (needsSpecialCharacter && !/[!@#$%^&*().?:|<>_-]/.test(input))
    errors.push('Password must include at least one special character.');
  return errors;
};

const DashboardContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 3),
}));

const AdminDashboardPage = () => {
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState([]);

  const handleCreateUser = () => {
    const errors = CheckPasswordIsSafe(newPassword);
    if (newUsername.trim() === '') errors.push("Username can't be empty.");
    if (errors.length > 0) {
      setValidationErrors(errors);
    } else {
      console.log('Creating user:', newUsername);
      // Backend call to create user goes here
      setValidationErrors([]);
    }
  };

  return (
    <DashboardContainer>
      <Helmet>
        <title>Dashboard | Vzw Kompas</title>
      </Helmet>
      <Typography variant="h1" gutterBottom>
        Admin Dashboard
      </Typography>

      <Stack spacing={2} sx={{ my: 4 }}>
        <Typography variant="h6">Create a New User</Typography>
        <TextField
          label="Username"
          value={newUsername}
          onChange={(e) => setNewUsername(e.target.value)}
          fullWidth
        />
        <TextField
          label="Password"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          fullWidth
        />
        {validationErrors.length > 0 && (
          <Alert severity="error">
            {validationErrors.map((error, index) => (
              <Typography key={index}>{error}</Typography>
            ))}
          </Alert>
        )}
        <Button variant="contained" onClick={handleCreateUser}>
          Create User
        </Button>
      </Stack>
    </DashboardContainer>
  );
};

export default AdminDashboardPage;
