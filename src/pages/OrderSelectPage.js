import React, { useState } from 'react';
import {
  Box,
  CardContent,
  CardMedia,
  CircularProgress,
  List,
  Typography,
  Button,
  CardActions,
  Card,
  CardActionArea,
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';

const BREAD_IMAGES = [
  '/icons/icon_big_black.png',
  '/icons/icon_big_blue.png',
  '/icons/icon_big_brown.png',
  '/icons/icon_big_green.png',
  '/icons/icon_big_orange.png',
  '/icons/icon_big_purple.png',
  '/icons/icon_big_red.png',
  '/icons/icon_big_white.png',
  '/icons/icon_big_yellow.png',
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

const ProductCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 0,
  maxWidth: 150,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  backgroundColor: theme.palette.background.paper,
  '&:hover': {
    boxShadow: theme.shadows[4],
  },
}));

const OrderSelectPage = () => {
  const navigate = useNavigate();
  const [selectedProducts, setSelectedProducts] = useState([]);
  const { products, loading, error } = useFetchProducts(
    localStorage.getItem('day'),
    BREAD_IMAGES
  );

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
    navigate('/bestelling/kassabeheerder', { state: { flow: 'order' } });
  };

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <CircularProgress />
        <Typography>Producten laden...</Typography>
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
                <ProductCard>
                  <CardActionArea onClick={() => handleAddProduct(product)}>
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
                  </CardActionArea>
                </ProductCard>
              </li>
            ))}
          </ProductGrid>

          <SelectedProductsContainer>
            <Typography variant="h2" align="center">
              Geselecteerde producten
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
                      </CardContent>
                      <CardActions>
                        <Button
                          variant="contained"
                          color="error"
                          size="small"
                          onClick={() => handleRemoveProduct(index)}
                          aria-label={`Verwijder ${product.product_name}`}
                          sx={{
                            fontSize: '1rem',
                          }}
                        >
                          Verwijder
                        </Button>
                      </CardActions>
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
