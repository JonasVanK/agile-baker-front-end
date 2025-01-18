import React, { useState, useEffect } from 'react';
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';

const PayconiqPage = () => {
  const navigate = useNavigate();
  const totalAmount = parseFloat(localStorage.getItem('totalPrice')).toFixed(2);
  const [loading, setLoading] = useState(true);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      const paymentUrl = `https://payconiq.com/`;
      setQrCodeUrl(paymentUrl);
      setLoading(false);
    }, 2000);
  }, [totalAmount]);

  const handleComplete = () => {
    setSuccess(true);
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
            QR code genereren...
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
            onClick={() => navigate('/order-complete')}
            sx={{ marginTop: 4, fontSize: '1.5rem', padding: '15px 30px' }}
          >
            Klaar
          </Button>
        </>
      ) : (
        <>
          <QRCodeCanvas value={qrCodeUrl} size={256} />
          <Typography variant="body1" sx={{ mt: 2, fontSize: '1.5rem' }}>
            Scan de QR code om te betalen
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

export default PayconiqPage;
