// src/pages/LandingPage.js
import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';

const LandingContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: '#ffffff',
  justifyContent: 'flex-start', // Align items to the top
});

const ActionButton = styled(Button)(({ theme }) => ({
  width: '50%',
  padding: theme.spacing(3), // Adjust padding to fit buttons better
  fontSize: '1rem',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    fontSize: '0.875rem',
  },
}));

const Logo = styled('img')(({ theme }) => ({
  marginBottom: theme.spacing(2),
  width: '60%', // Scales the logo for better fit
  maxWidth: '150px',
  [theme.breakpoints.up('sm')]: {
    width: '50%',
    maxWidth: '200px',
  },
}));

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <LandingContainer>
      <Logo src="/images/logo.png" alt="Bakery Logo" />
      <Typography
        variant="h1"
        sx={{ fontWeight: 'bold', mb: 4, mt: 2, fontSize: '2rem' }}
      >
        Vzw Kompas
      </Typography>
      <Stack
        spacing={2}
        alignItems="center"
        sx={{
          width: '100%',
          maxWidth: { xs: '90%', sm: '70%', md: '60%' },
          flexGrow: 1,
        }}
      >
        <ActionButton
          onClick={() => navigate('/afhalen')}
          variant="contained"
          color="secondary"
        >
          Afhalen
        </ActionButton>
        <ActionButton
          onClick={() => navigate('/bestelling')}
          variant="contained"
          color="secondary"
        >
          Bestelling
        </ActionButton>
        <ActionButton
          onClick={() => navigate('/overzicht')}
          variant="contained"
          color="secondary"
        >
          Overzicht
        </ActionButton>
      </Stack>
    </LandingContainer>
  );
};

export default LandingPage;
