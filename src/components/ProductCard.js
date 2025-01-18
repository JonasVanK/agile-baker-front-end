import React from 'react';
import { Typography, Button } from '@mui/material';
import { OrderCard } from './StyledComponents';

const ProductCard = ({ order, onSelect }) => {
  return (
    <OrderCard>
      <Typography
        variant="body1"
        sx={{
          flex: 1,
          textAlign: 'left',
          fontWeight: 'bold',
        }}
      >
        {order.client_name}
      </Typography>
      <Button
        variant="contained"
        color="secondary"
        onClick={onSelect}
        sx={{
          minWidth: '120px',
          textTransform: 'none',
        }}
      >
        Selecteer
      </Button>
    </OrderCard>
  );
};

export default ProductCard;
