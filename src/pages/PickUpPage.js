import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Button,
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';

const PickUpContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.default,
}));

const ProductCard = styled(Paper)(({ theme }) => ({
  width: '100%',
  maxWidth: '400px',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
}));

const ProductImage = styled('img')({
  width: '100%',
  height: 'auto',
  borderRadius: '8px',
  marginBottom: '16px',
});

const PickUpPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Use the API URL from the .env file
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/pickups`
        );
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <PickUpContainer>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading products...
        </Typography>
      </PickUpContainer>
    );
  }

  if (error) {
    return (
      <PickUpContainer>
        <Typography variant="h6" color="error">
          Failed to load products. Please try again later.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/landing')}>
          Go Back
        </Button>
      </PickUpContainer>
    );
  }

  return (
    <PickUpContainer>
      <Typography variant="h3" sx={{ mb: 4 }}>
        Pick Up Your Products
      </Typography>
      {products.map((product) => (
        <ProductCard key={product.id}>
          <ProductImage src={product.image} alt={product.product_name} />
          <Typography variant="h6">{product.product_name}</Typography>
          <Typography variant="body1">${product.price.toFixed(2)}</Typography>
        </ProductCard>
      ))}
      <Button
        variant="contained"
        color="secondary"
        onClick={() => navigate('/landing')}
      >
        Go Back
      </Button>
    </PickUpContainer>
  );
};

export default PickUpPage;
