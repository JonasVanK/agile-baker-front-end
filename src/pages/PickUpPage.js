import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FetchWithToken } from '../services/DataBaseConnection';
import { PickUpContainer } from '../components/StyledComponents';
import ProductCard from '../components/ProductCard';

const PickUpPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const query = `
          query {
            getOrders {
              id
              price
              paid
              completed
              order_date
              products {
                id
                product_name
                price
                amount
              }
            }
          }
        `;
        const data = await FetchWithToken(query);
        setOrders(data.getOrders);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleSelect = (orderId) => {
    console.log(`Selected order ID: ${orderId}`);
  };

  if (loading) {
    return (
      <PickUpContainer>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Bezig met laden van de bestellingen...
        </Typography>
      </PickUpContainer>
    );
  }

  if (error) {
    return (
      <PickUpContainer>
        <Typography variant="h6" color="error">
          Er is een fout opgetreden bij het laden van de bestellingen. Probeer
          later opnieuw.
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          onClick={() => navigate('/landing')}
        >
          Terug
        </Button>
      </PickUpContainer>
    );
  }

  return (
    <PickUpContainer>
      <Helmet>
        <title>Afhalen | Vwz Kompas</title>
      </Helmet>
      <Typography
        variant="h1"
        sx={{
          mb: 4,
          fontSize: { xs: '2rem', sm: '3rem' },
        }}
      >
        Bestellingen lijst
      </Typography>
      <Box
        sx={{
          width: '100%',
          maxWidth: '800px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {orders.map((order) => (
          <ProductCard key={order.id} order={order} onSelect={handleSelect} />
        ))}
      </Box>
      <Button
        variant="contained"
        color="secondary"
        onClick={() => navigate('/landing')}
        sx={{ mt: 4 }}
      >
        Terug
      </Button>
    </PickUpContainer>
  );
};

export default PickUpPage;
