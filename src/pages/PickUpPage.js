import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FetchWithToken } from '../services/DataBaseConnection';
import {
  PickUpContainer,
  OrderCard,
  visuallyHidden,
} from '../components/StyledComponents';

const PickUpPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrdersByDate = async () => {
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
                image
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

    fetchOrdersByDate();
  }, []);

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
        Bestellingen voor {new Date().toLocaleDateString()}
      </Typography>
      {orders.map((order) => (
        <article key={order.id}>
          <OrderCard>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.5rem', sm: '2rem' },
              }}
            >
              Bestelling ID: {order.id}
            </Typography>
            <Typography variant="body1">
              Totale Prijs: €{order.price.toFixed(2)}
            </Typography>
            <Typography variant="body1">
              Status: {order.completed ? 'Voltooid' : 'In Behandeling'}
            </Typography>
            <Typography variant="body1">Datum: {order.order_date}</Typography>
            <Box sx={{ mt: 2 }}>
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: '1rem', sm: '1.5rem' },
                }}
              >
                Producten
                <span style={visuallyHidden}>
                  voor bestelling {order.id}
                </span>:
              </Typography>
              {order.products.map((product) => (
                <Box
                  key={product.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    mb: 1,
                  }}
                >
                  <Typography>{product.product_name}</Typography>
                  <Typography>€{product.price.toFixed(2)}</Typography>
                  <Typography>Aantal: {product.amount}</Typography>
                </Box>
              ))}
            </Box>
          </OrderCard>
        </article>
      ))}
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
