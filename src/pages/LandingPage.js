// src/pages/LandingPage.js
import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const LandingContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: theme.palette.background.default,
  justifyContent: 'center',
  flexGrow: 1,
  padding: theme.spacing(2),
}));

const ActionButton = styled(Button)(({ theme }) => ({
  flexGrow: 1,
  width: '75%',
  fontSize: theme.typography.h6.fontSize,
  padding: '20px 40px',
}));

const LandingPage = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    try {
      navigate(path);
    } catch (err) {
      console.error(`Navigation to ${path} failed:`, err);
    }
  };

  return (
    <LandingContainer>
      <Helmet>
        <title>Home | Vzw kompas</title>
      </Helmet>
      <Stack
        spacing={3}
        alignItems="center"
        sx={{ width: '100%', maxWidth: { xs: '80%', sm: '60%', md: '50%' } }}
      >
        <Typography
          variant="h1"
          sx={{
            mb: 4,
            fontSize: { xs: '2rem', sm: '3rem' }, // Adjust font size for different screen sizes
            textAlign: 'center',
          }}
        >
          Welcome to <span style={{ color: '#6200ee' }}>Vzw Kompas</span>
        </Typography>
        <ActionButton
          onClick={() => handleNavigation('/afhalen')}
          variant="contained"
          color="secondary"
          aria-label="Go to Pick-Up Orders page"
        >
          Afhalen
        </ActionButton>
        <ActionButton
          onClick={() => handleNavigation('/bestelling')}
          variant="contained"
          color="secondary"
          aria-label="Go to Create Order page"
        >
          Bestelling
        </ActionButton>
        <ActionButton
          onClick={() => handleNavigation('/overzicht')}
          variant="contained"
          color="secondary"
          aria-label="Go to Overview page"
        >
          Overzicht
        </ActionButton>
      </Stack>
    </LandingContainer>
  );
};

export default LandingPage;
