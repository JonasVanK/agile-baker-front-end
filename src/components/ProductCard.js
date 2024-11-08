import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from '@mui/material';

const ProductCard = ({ product }) => {
  return (
    <Card sx={{ maxWidth: { xs: 200, sm: 250, md: 300 } }}>
      <CardMedia
        component="img"
        height={{ xs: 100, sm: 140, md: 180 }}
        image={product.image}
        alt={product.name}
      />
      <CardContent>
        <Typography variant="h6">{product.name}</Typography>
        <Typography variant="body2">${product.price.toFixed(2)}</Typography>
        <Button
          component="a"
          href={`/product/${product.id}`}
          variant="contained"
          color="secondary"
          sx={{ mt: 2, width: { xs: '100%', sm: '80%', md: '60%' } }}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
