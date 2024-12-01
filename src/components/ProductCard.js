// src/components/ProductCard.js
import React from 'react';
import {
  CardActionArea,
  CardMedia,
  CardContent,
  Typography,
} from '@mui/material';

const ProductCard = ({ product, onAdd }) => {
  return (
    <CardActionArea onClick={() => onAdd(product)}>
      <CardMedia
        component="img"
        height="100"
        image={product.image}
        alt={`Afbeelding van ${product.product_name}`}
      />
      <CardContent>
        <Typography variant="body1" align="center">
          {product.product_name}
        </Typography>
        <Typography variant="caption" color="textSecondary" align="center">
          €{product.price.toFixed(2)}
        </Typography>
      </CardContent>
    </CardActionArea>
  );
};

export default ProductCard;
