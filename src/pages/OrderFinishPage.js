import React from 'react';
import { Box, Button, CircularProgress, Typography } from '@mui/material';
import useCreateOrder from '../hooks/useCreateOrder';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';

const OrderFinishContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.spacing(4),
  padding: theme.spacing(2),
}));

const OrderFinishPage = () => {
  const navigate = useNavigate();
  const orderDate = localStorage.getItem('date');
  const products = Object.values(JSON.parse(localStorage.getItem('products')));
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
  const simplifiedProductsString = simplifiedProducts
    .map(
      (obj) =>
        '{' +
        Object.entries(obj)
          .map(
            ([key, value]) =>
              `${key}: ${typeof value === 'string' ? `"${value}"` : value}`
          )
          .join(', ') +
        '}'
    )
    .join(', ');

  const handleReady = () => {
    navigate('/landing');
  };

  const { loading, error } = useCreateOrder(
    totalPrice,
    orderDate,
    firstName,
    lastName,
    employeeId,
    `[${simplifiedProductsString}]`
  );

  return (
    <OrderFinishContainer>
      <Typography variant="h1" align="center">
        Bestelling afronden
      </Typography>
      {!error ? (
        <>
          {loading ? (
            <>
              <CircularProgress size="30px" color="secondary" />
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

      <Button
        variant="contained"
        color="secondary"
        size="large"
        onClick={handleReady}
        disabled={loading}
        sx={{ fontSize: '1.2rem', padding: '10px 20px' }}
      >
        Klaar
      </Button>
    </OrderFinishContainer>
  );
};

export default OrderFinishPage;
