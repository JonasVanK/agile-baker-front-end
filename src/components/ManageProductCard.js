import React from 'react';
import { Typography, Button } from '@mui/material';
import { ProductCardContainer } from './StyledComponents';

const ManageProductCard = ({ Product, onSelect }) => {
  return (
    <ProductCardContainer>
      <Typography
        variant="body1"
        sx={{
          flex: 1,
          textAlign: 'left',
          fontWeight: 'bold',
        }}
      >
        {Product.product_name}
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
        change
      </Button>
    </ProductCardContainer>
  );
};

export default ManageProductCard;
