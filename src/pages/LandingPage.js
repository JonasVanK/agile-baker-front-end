import React from 'react';
import { Box, Button, Stack } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';

const LandingContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#ffffff',
});

const ActionButton = styled(Button)({
  width: '100%',
  padding: '80px', // Adjusted padding for better responsiveness
  fontSize: '1.5rem',
});

const Logo = styled('img')({
  marginBottom: '20px', // Reduced spacing to bring logo and buttons closer
});

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <LandingContainer>
      <Logo src="/images/logo.png" alt="Bakery Logo" />
      <Stack
        spacing={3}
        alignItems="center"
        sx={{ width: '100%', maxWidth: { xs: '80%', sm: '60%', md: '50%' } }}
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
