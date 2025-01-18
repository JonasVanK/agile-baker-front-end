import React, { useState } from 'react';
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const BankcontactPage = () => {
  const navigate = useNavigate();
  const totalAmount = parseFloat(localStorage.getItem('totalPrice')).toFixed(2);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePayment = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  const handleComplete = () => {
    navigate('/order-complete');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: { xs: 2, md: 4 },
        backgroundColor: '#ffffff',
        minHeight: '100vh',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Typography variant="h4" sx={{ marginBottom: 4 }}>
        Totaal: €{totalAmount}
      </Typography>
      {loading ? (
        <>
          <CircularProgress size="40px" color="secondary" />
          <Typography variant="body1" sx={{ mt: 2, fontSize: '1.5rem' }}>
            Bezig met verwerken...
          </Typography>
        </>
      ) : success ? (
        <>
          <Typography variant="body1" sx={{ mt: 2, fontSize: '1.5rem' }}>
            Betaling succesvol!
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleComplete}
            sx={{ marginTop: 4, fontSize: '1.5rem', padding: '15px 30px' }}
          >
            Klaar
          </Button>
        </>
      ) : (
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handlePayment}
          sx={{ marginTop: 4, fontSize: '1.5rem', padding: '15px 30px' }}
        >
          Betalen
        </Button>
      )}
      {!success && (
        <Button
          variant="contained"
          color="secondary"
          size="large"
          onClick={() => navigate(-1)}
          sx={{ marginTop: 4, fontSize: '1.5rem', padding: '15px 30px' }}
        >
          Terug
        </Button>
      )}
    </Box>
  );
};

export default BankcontactPage;
