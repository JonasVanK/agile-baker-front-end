import React, { useEffect, useRef } from 'react';
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import useCreateOrder from '../hooks/useCreateOrder';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';

const OrderFinishContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  gap: theme.spacing(4),
  padding: theme.spacing(4),
  backgroundColor: '#f9f9f9',
  borderRadius: '8px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
}));

const OrderFinishPage = () => {
  const navigate = useNavigate();
  const orderDate = localStorage.getItem('date');
  const products = JSON.parse(localStorage.getItem('products')) || [];
  const totalPrice = products.reduce(
    (total, product) => total + product.price * product.count,
    0
  );
  const firstName = localStorage.getItem('first_name');
  const lastName = localStorage.getItem('last_name');
  const employeeId = JSON.parse(localStorage.getItem('selectedCashier')).id;
  const simplifiedProducts = products.map((item) => ({
    id: item.id,
    amount: item.count,
  }));

  const handleReady = () => {
    navigate('/landing');
  };

  const handlePayNow = () => {
    navigate('/afhalen');
  };

  const { createOrder, loading, error } = useCreateOrder();
  const orderCreated = useRef(false);

  useEffect(() => {
    if (!orderCreated.current) {
      createOrder(
        totalPrice,
        orderDate,
        firstName,
        lastName,
        employeeId,
        simplifiedProducts
      );
      orderCreated.current = true;
    }
  }, [
    createOrder,
    totalPrice,
    orderDate,
    firstName,
    lastName,
    employeeId,
    simplifiedProducts,
  ]);

  return (
    <OrderFinishContainer>
      <Typography variant="h1" align="center">
        Bestelling afronden
      </Typography>
      {!error ? (
        <>
          {loading ? (
            <>
              <CircularProgress size="40px" color="secondary" />
              <Typography variant="body1" sx={{ mt: 2, fontSize: '1.5rem' }}>
                Bezig met opslaan...
              </Typography>
            </>
          ) : (
            <Typography variant="body1" sx={{ mt: 2, fontSize: '1.5rem' }}>
              De bestelling werd succesvol opgeslaan!
            </Typography>
          )}
        </>
      ) : (
        <Typography
          variant="body1"
          color="error"
          sx={{ mt: 2, fontSize: '1.5rem' }}
        >
          Er ging iets mis, probeer het later nog eens.
        </Typography>
      )}

      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          onClick={handleReady}
          disabled={loading}
          sx={{ fontSize: '1.5rem', padding: '15px 30px' }}
        >
          Klaar
        </Button>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={handlePayNow}
          disabled={loading}
          sx={{ fontSize: '1.5rem', padding: '15px 30px' }}
        >
          Nu Betalen
        </Button>
      </Box>
    </OrderFinishContainer>
  );
};

export default OrderFinishPage;
