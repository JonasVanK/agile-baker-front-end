import React, { useState } from 'react';
import {
  Box,
  CardActionArea,
  CardContent,
  CardMedia,
  CircularProgress,
  List,
  Typography,
  Button,
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate, useLocation } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';

const OrderSelectContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.spacing(4),
  padding: theme.spacing(2),
}));

const ProductGrid = styled(List)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: theme.spacing(2),
  width: '100%',
  padding: 0,
}));

const SelectedProductsContainer = styled(Box)(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(4),
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[2],
}));

const ProductCard = styled(CardActionArea)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  maxWidth: 150,
  padding: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  backgroundColor: theme.palette.background.paper,
  '&:hover': {
    boxShadow: theme.shadows[4],
  },
}));

const OrderSelectPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedDate = location.state?.selectedDate || 'monday'; // Default to 'monday' if no date is provided
  const [selectedProducts, setSelectedProducts] = useState([]);
  const { products, loading, error } = useFetchProducts(selectedDate);

  const handleAddProduct = (product) => {
    setSelectedProducts((prev) => [
      ...prev,
      { ...product, id: product.id, count: 1 },
    ]);
  };

  const handleRemoveProduct = (index) => {
    setSelectedProducts((prev) => prev.filter((_, i) => i !== index));
  };

  const handleReady = () => {
    const productCounts = selectedProducts.reduce((acc, product) => {
      if (acc[product.id]) {
        acc[product.id].count += 1;
      } else {
        acc[product.id] = { ...product, count: 1 };
      }
      return acc;
    }, {});

    const formattedProducts = Object.values(productCounts).map((product) => ({
      id: product.id,
      product_name: product.product_name,
      price: product.price,
      count: product.count,
    }));

    localStorage.setItem('products', JSON.stringify(formattedProducts));
    navigate('/order/cashier', { state: { flow: 'order' } });
  };

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <CircularProgress />
        <Typography>Loading products...</Typography>
      </Box>
    );
  }

  return (
    <OrderSelectContainer>
      <Typography variant="h1" align="center">
        Select Products
      </Typography>

      {!error ? (
        <>
          <Typography variant="h2" align="center">
            Available Products
          </Typography>
          <ProductGrid>
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard onClick={() => handleAddProduct(product)}>
                  <CardMedia
                    component="img"
                    height="100"
                    image={product.image}
                    alt={`Image of ${product.product_name}`}
                  />
                  <CardContent>
                    <Typography variant="body1" align="center">
                      {product.product_name}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      €{product.price.toFixed(2)}
                    </Typography>
                  </CardContent>
                </ProductCard>
              </li>
            ))}
          </ProductGrid>

          <SelectedProductsContainer>
            <Typography variant="h2" align="center">
              Selected Products
            </Typography>
            <ProductGrid>
              {selectedProducts.map((product, index) => (
                <li key={index}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 1,
                      padding: '10px',
                      borderRadius: '8px',
                    }}
                  >
                    <ProductCard>
                      <CardMedia
                        component="img"
                        height="100"
                        image={product.image}
                        alt={`Image of ${product.product_name}`}
                      />
                      <CardContent>
                        <Typography
                          variant="h5"
                          align="center"
                          sx={{ fontWeight: 'bold' }}
                        >
                          {product.product_name}
                        </Typography>
                      </CardContent>
                      <Button
                        variant="contained"
                        color="error"
                        size="small"
                        onClick={() => handleRemoveProduct(index)}
                        aria-label={`Remove ${product.product_name}`}
                        sx={{
                          width: '80%',
                          fontSize: '1rem',
                        }}
                      >
                        Remove
                      </Button>
                    </ProductCard>
                  </Box>
                </li>
              ))}
            </ProductGrid>
            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Button
                variant="contained"
                color="success"
                size="large"
                onClick={handleReady}
                sx={{ fontSize: '1.2rem', padding: '10px 20px' }}
              >
                Ready
              </Button>
            </Box>
          </SelectedProductsContainer>
        </>
      ) : (
        <Typography variant="body1" color="error">
          There is a problem loading the products. Please try again later.
        </Typography>
      )}
    </OrderSelectContainer>
  );
};

export default OrderSelectPage;
