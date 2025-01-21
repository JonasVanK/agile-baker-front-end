import React, { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { PaymentSucceededModal } from '../components/PaymentSucceededModal';
import useUpdateOrder from '../hooks/useUpdateOrder';

const BankcontactPage = () => {
  const navigate = useNavigate();
  const totalAmount = parseFloat(localStorage.getItem('totalPrice')).toFixed(2);
  const [success, setSuccess] = useState(false);

  const { updateOrder, loading, fetchError } = useUpdateOrder();
  const handlePayment = () => {
    const orderID = localStorage.getItem('orderId');
    const employeeId = JSON.parse(localStorage.getItem('selectedCashier')).id;
    updateOrder(orderID, employeeId, '"cash"');
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      navigate('/landing');
    }, 3000);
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
        Totaal: € {totalAmount}
      </Typography>
      <Button
        variant="contained"
        color="primary"
        size="large"
        onClick={handlePayment}
        sx={{ marginTop: 4, fontSize: '1.5rem', padding: '15px 30px' }}
      >
        Betaling afronden
      </Button>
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
      <PaymentSucceededModal
        showSuccess={success}
        error={fetchError}
        loading={loading}
      />
    </Box>
  );
};

export default BankcontactPage;
