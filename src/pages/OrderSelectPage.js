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
import { useNavigate } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts'; // Custom hook abstraction for data fetching

// Bread images from public folder
const BREAD_IMAGES = [
  '/images/bread1.jpg',
  '/images/bread2.jpg',
  '/images/bread3.jpg',
];

const OrderSelectContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.spacing(4),
  padding: theme.spacing(2),
}));

const ProductGrid = styled(List)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
  gap: theme.spacing(2),
  width: '100%',
  padding: 0,
}));

const SelectedProductsContainer = styled(Box)(({ theme }) => ({
  width: '100%',
  marginTop: theme.spacing(4),
  padding: theme.spacing(2),
  border: `2px solid ${theme.palette.primary.main}`,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[2],
}));

const ProductCard = styled(CardActionArea)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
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
  const [selectedProducts, setSelectedProducts] = useState({});
  const { products, loading, error } = useFetchProducts('monday', BREAD_IMAGES);

  const handleAddProduct = (product) => {
    setSelectedProducts((prev) => ({
      ...prev,
      [product.id]: {
        ...product,
        count: (prev[product.id]?.count || 0) + 1,
      },
    }));
  };

  const handleRemoveProduct = (productId) => {
    setSelectedProducts((prev) => {
      const updated = { ...prev };
      if (updated[productId].count > 1) {
        updated[productId].count -= 1;
      } else {
        delete updated[productId];
      }
      return updated;
    });
  };

  const handleReady = () => {
    localStorage.setItem('products', JSON.stringify(selectedProducts));
    navigate('/bestelling/kassabeheerder', { state: { flow: 'order' } });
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
        Producten Selecteren
      </Typography>

      {!error ? (
        <>
          <Typography variant="h2" align="center">
            Beschikbare producten
          </Typography>
          <ProductGrid>
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard onClick={() => handleAddProduct(product)}>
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
              Geselecteerde producten
            </Typography>
            <ProductGrid>
              {Object.values(selectedProducts).map((product) => (
                <li key={product.id}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 1,
                      border: '1px solid grey',
                      padding: '10px',
                      borderRadius: '8px',
                    }}
                  >
                    <ProductCard>
                      <CardMedia
                        component="img"
                        height="100"
                        image={product.image}
                        alt={`Afbeelding van ${product.product_name}`}
                      />
                      <CardContent>
                        <Typography
                          variant="h5"
                          align="center"
                          sx={{ fontWeight: 'bold' }}
                        >
                          {product.product_name}
                        </Typography>
                        <Typography
                          variant="body1"
                          align="center"
                          sx={{
                            fontWeight: 'bold',
                            fontSize: '1.5rem',
                            color: '#a81be7',
                          }}
                        >
                          Aantal: {product.count}
                        </Typography>
                      </CardContent>
                    </ProductCard>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleRemoveProduct(product.id)}
                      aria-label={`Remove all ${product.product_name}`}
                      sx={{
                        width: '80%',
                        fontSize: '1rem',
                      }}
                    >
                      Verwijder
                    </Button>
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
                Klaar
              </Button>
            </Box>
          </SelectedProductsContainer>
        </>
      ) : (
        <Typography variant="body1" color="error">
          Er is een probleem met het laden van de producten. Probeer het later
          nog eens.
        </Typography>
      )}
    </OrderSelectContainer>
  );
};

export default OrderSelectPage;
