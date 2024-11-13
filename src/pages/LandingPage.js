// src/pages/LandingPage.js
import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';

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

const Logo = styled('img')(({ theme }) => ({
  // display: 'flex',
  // alignItems: 'center',
  // justifyContent: 'center',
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
        sx={{ fontWeight: 'bold', mb: 4, mt: 2, fontSize: '4rem' }}
      >
        Vzw Kompas
      </Typography>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '3%',
          flexGrow: 1,
          width: '100%',
        }}
        // spacing={2}
        // alignItems="center"
        // sx={{
        //   width: '100%',
        //   maxWidth: { xs: '90%', sm: '70%', md: '60%' },
        //   flexGrow: 1,
        // }}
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
      </div>
    </LandingContainer>
  );
};

export default LandingPage;
