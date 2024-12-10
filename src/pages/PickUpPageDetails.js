import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { FetchWithToken } from '../services/DataBaseConnection';

const PickUpPageDetails = () => {
  const [orderDetails, setOrderDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Assuming the order ID is passed via state from the previous page
  const { orderId } = location.state || {};

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!orderId) {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        const query = `
          query {
            getOrder(id: ${orderId}) {
              products {
                id
                product_name
                price
                image
                amount
              }
            }
          }
        `;

        const data = await FetchWithToken(query);
        console.log('Response from API:', data);

        if (data.getOrder) {
          // Expand the product list to separate each item based on its quantity
          const expandedProducts = data.getOrder.products.flatMap((product) =>
            Array(product.amount).fill({
              id: product.id,
              product_name: product.product_name,
              image: product.image,
            })
          );
          setOrderDetails(expandedProducts);
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching order details:', err);
        setError(true);
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [orderId]);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Bezig met laden van de bestellingen...
        </Typography>
      </Box>
    );
  }

  if (error || !orderDetails.length) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <Typography variant="h6" color="error" sx={{ mb: 4 }}>
          Er is een fout opgetreden of er zijn geen producten in deze
          bestelling.
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          onClick={() => navigate(-1)}
        >
          Terug
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: '80vh',
        padding: 4,
        backgroundColor: '#ffffff',
      }}
    >
      <Typography variant="h1" align="center" sx={{ mb: 4 }}>
        Bestelling Details
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: 2,
          width: '100%',
          maxWidth: '800px',
        }}
      >
        {orderDetails.map((product, index) => (
          <Box
            key={`${product.id}-${index}`}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: 2,
              backgroundColor: '#fff',
              borderRadius: '8px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Box
              sx={{
                width: '100px',
                height: '100px',
                backgroundColor: '#e0e0e0',
                borderRadius: '8px',
                backgroundImage: `url(${product.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <Typography
              variant="body1"
              align="center"
              sx={{ mt: 2, fontWeight: 'bold' }}
            >
              {product.product_name}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '600px',
          mt: 4,
        }}
      >
        <Button
          variant="contained"
          color="secondary"
          onClick={() => navigate(-1)}
          sx={{
            width: '45%',
            backgroundColor: '#6200ea',
            color: '#fff',
            '&:hover': {
              backgroundColor: '#4500a3',
            },
          }}
        >
          Terug
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={() => navigate('/PaymentMethodPage')} // Replace with the actual next page route
          sx={{
            width: '45%',
            padding: '20px 40px',
            backgroundColor: '#6200ea',
            color: '#fff',
            '&:hover': {
              backgroundColor: '#4500a3',
            },
          }}
        >
          Klaar
        </Button>
      </Box>
    </Box>
  );
};

export default PickUpPageDetails;
