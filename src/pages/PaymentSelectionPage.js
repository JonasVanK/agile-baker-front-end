import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const PaymentSelectionPage = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: '80vh',
        padding: 20,
        backgroundColor: '#f9f9f9',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          width: '100%',
          maxWidth: '400px',
        }}
      >
        {/* Cash Button */}
        <Button
          onClick={() => navigate('/cash-payment')} // Replace with actual route
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 4,
            backgroundColor: '#e0e0e0',
            borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            '&:hover': {
              backgroundColor: '#d6d6d6',
            },
          }}
        >
          <Box
            sx={{
              width: '80px',
              height: '80px',
              backgroundColor: '#c4c4c4',
              borderRadius: '8px',
              marginBottom: 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Placeholder for Icon */}
            <img
              src="/icons/cash-icon.png" // Replace with the actual cash icon path
              alt="Cash Icon"
              style={{ width: '90%' }}
            />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333' }}>
            Cash
          </Typography>
        </Button>

        {/* Payconiq Button */}
        <Button
          onClick={() => navigate('/payconiq-payment')} // Replace with actual route
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 4,
            backgroundColor: '#e0e0e0',
            borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            '&:hover': {
              backgroundColor: '#d6d6d6',
            },
          }}
        >
          <Box
            sx={{
              width: '80px',
              height: '80px',
              backgroundColor: '#c4c4c4',
              borderRadius: '8px',
              marginBottom: 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Placeholder for Icon */}
            <img
              src="/icons/payconiq-icon.png" // Replace with the actual Payconiq icon path
              alt="Payconiq Icon"
              style={{ width: '90%', borderRadius: '8px' }}
            />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333' }}>
            Payconiq
          </Typography>
        </Button>
      </Box>

      {/* Back Button */}
      <Button
        onClick={() => navigate(-1)} // Go back to the previous page
        sx={{
          marginTop: 4,
          padding: '20px 40px',
          backgroundColor: '#6200ea',
          color: '#fff',
          borderRadius: '8px',
          fontSize: '1rem',
          fontWeight: 'bold',
          '&:hover': {
            backgroundColor: '#4500a3',
          },
        }}
      >
        Terug
      </Button>
    </Box>
  );
};

export default PaymentSelectionPage;
