import React from 'react';
import { Box, Grid, Button } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';

const LandingContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: '#ffffff',
});

const Logo = styled('img')(({ theme }) => ({
  marginBottom: theme.spacing(2), // Reduced spacing below the logo
  width: '80%',
  maxWidth: '300px',
  [theme.breakpoints.up('sm')]: {
    width: '60%',
    maxWidth: '400px',
  },
}));

const ContentWrapper = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-start', // Keeps items close to the top
  width: '100%',
  flexGrow: 1, // Allows content to grow in height but keeps footer at the bottom
});

const ActionButton = styled(Button)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(5), // Adjusted padding
  fontSize: '1.5rem',
  marginBottom: theme.spacing(1.5), // Smaller spacing between buttons
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(4),
    fontSize: '1.2rem',
  },
}));

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <LandingContainer>
      {/* Logo directly under the header */}
      <Logo src="/images/logo.png" alt="Bakery Logo" />

      {/* Main content area */}
      <ContentWrapper>
        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={12} sm={10} md={8}>
            <ActionButton
              component="a"
              onClick={() => navigate('/afhalen')}
              variant="contained"
              color="secondary"
            >
              Afhalen
            </ActionButton>
            <ActionButton
              component="a"
              onClick={() => navigate('/bestelling')}
              variant="contained"
              color="secondary"
            >
              Bestelling
            </ActionButton>
            <ActionButton
              component="a"
              onClick={() => navigate('/overzicht')}
              variant="contained"
              color="secondary"
            >
              Overzicht
            </ActionButton>
          </Grid>
        </Grid>
      </ContentWrapper>
    </LandingContainer>
  );
};

export default LandingPage;
