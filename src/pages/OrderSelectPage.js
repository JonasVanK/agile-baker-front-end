import { useNavigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/system';
import React from 'react';

const OrderSelectContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
});

const getProductsOfSelectedDay = async (day) => {
  const response = await fetch(
    `${process.env.REACT_APP_SERVICE_URL}/graphql/`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: 'Bearer hier_dan_jouw_token',
      },
      body: JSON.stringify({ query: '{ getProductsByDayOfWeek }' }),
    }
  );
};

const OrderSelectPage = () => {
  const navigate = useNavigate();
  return (
    <OrderSelectContainer>
      <Typography
        variant="h1"
        sx={{ fontSize: 50, marginBottom: 4, marginTop: 4 }}
      >
        Bestelling Selecteren
      </Typography>
    </OrderSelectContainer>
  );
};

export default OrderSelectPage;
