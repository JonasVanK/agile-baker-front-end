import React from 'react';
import { Box, Typography, Button, Paper } from '@mui/material';

const ProductCard = ({ order, onSelect }) => {
  return (
    <Paper
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 2,
        boxShadow: 3,
        marginBottom: 2,
      }}
    >
      {/* Order Details */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'row', gap: 2 }}>
        <Typography variant="body1">
          <strong>ID:</strong> {order.id}
        </Typography>
        <Typography variant="body1">
          <strong>Datum:</strong> {order.order_date.split('T')[0]}
        </Typography>
        <Typography variant="body1">
          <strong>Status:</strong>{' '}
          {order.completed ? 'Voltooid' : 'In Behandeling'}
        </Typography>
        <Typography variant="body1">
          <strong>Totaal:</strong> €{order.price.toFixed(2)}
        </Typography>
      </Box>

      {/* Product Details */}
      <Box
        sx={{
          flex: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2">
            <strong>Producten:</strong>{' '}
            {order.products.map(
              (product, index) =>
                `${product.product_name} - €${product.price.toFixed(2)} x ${product.amount}${
                  index !== order.products.length - 1 ? ', ' : ''
                }`
            )}
          </Typography>
        </Box>

        {/* Select Button */}
        <Button
          variant="contained"
          color="secondary"
          onClick={() => onSelect(order.id)}
        >
          Selecteer
        </Button>
      </Box>
    </Paper>
  );
};

export default ProductCard;
