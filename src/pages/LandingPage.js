// src/pages/LandingPage.js
import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';

const LandingContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: '#ffffff',
  justifyContent: 'center', // Align items to the top
  // height: '100vh',
  flexGrow: 1,
});

const ActionButton = styled(Button)(() => ({
  flexGrow: 1,
  width: '75%',
  fontSize: '2rem',
}));

const LandingPage = () => {
  const navigate = useNavigate();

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
          }}
        >
          Home
        </Typography>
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
