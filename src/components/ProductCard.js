import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from '@mui/material';

const ProductCard = ({ product, addToCart }) => {
  return (
    <Card>
      <CardMedia
        component="img"
        height="140"
        image={product.image}
        alt={product.name}
      />
      <CardContent>
        <Typography variant="h6">{product.name}</Typography>
        <Typography variant="body2">${product.price.toFixed(2)}</Typography>
          <Button
              component="a"
              href={`/product/${product.id}`}  // Example dynamic link to product page
              variant="contained"
              color="secondary"
              sx={{ mt: 2 }}
          >
              Add to Cart
          </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
