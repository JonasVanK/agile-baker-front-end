import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { FetchWithToken } from '../services/DataBaseConnection';
import { format } from 'date-fns'; // Gebruik voor het formatteren van de datum

const PickUpPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  // Bereken de huidige dag
  const currentDate = new Date();
  const formattedDate = format(currentDate, 'EEEE dd/MM/yyyy'); // "Maandag 04/12/2024"

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const query = `
          query {
            getOrders {
              id
              completed
              order_date
              people {
                first_name
                last_name
              }
            }
          }
        `;
        const data = await FetchWithToken(query);
        console.log('Response from API:', data);

        const formattedOrders = data.getOrders.map((order) => ({
          id: order.id,
          client_name: order.people
            ? `${order.people.first_name} ${order.people.last_name}`
            : 'Onbekend',
        }));

        setOrders(formattedOrders);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError(true);
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          padding: 4,
          backgroundColor: '#f9f9f9',
        }}
      >
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Bezig met laden van de bestellingen...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          padding: 4,
          backgroundColor: '#f9f9f9',
        }}
      >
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
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 4,
        backgroundColor: '#f9f9f9',
        minHeight: '100vh',
      }}
    >
      <Helmet>
        <title>Bestellingen lijst | Vwz Kompas</title>
      </Helmet>
      <Typography variant="h1" align="center" sx={{ mb: 1 }}>
        Bestellingen lijst
      </Typography>
      <Typography
        variant="subtitle1"
        align="center"
        sx={{ color: 'textSecondary', mb: 4 }}
      >
        Voor: {formattedDate}
      </Typography>
      <Box
        sx={{
          width: '100%',
          maxWidth: '800px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          backgroundColor: '#fff',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        }}
      >
        {orders.map((order) => (
          <Box
            key={order.id}
            onClick={() =>
              navigate('/pickup-details', { state: { orderId: order.id } })
            }
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 2,
              borderBottom: '1px solid #ddd',
              cursor: 'pointer',
              '&:last-child': {
                borderBottom: 'none',
              },
              '&:hover': {
                backgroundColor: '#f5f5f5',
              },
            }}
          >
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
              {order.client_name}
            </Typography>
            <Button
              variant="contained"
              onClick={(e) => {
                e.stopPropagation(); // Prevent click event from propagating to the row
                navigate('/pickup-details', { state: { orderId: order.id } });
              }}
              sx={{
                backgroundColor: '#6200ea',
                color: '#fff',
                padding: '10px 20px',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: '#4500a3',
                },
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
        sx={{
          mt: 4,
          padding: '20px 40px',
          backgroundColor: '#6200ea',
          color: '#fff',
          '&:hover': {
            backgroundColor: '#4500a3',
          },
        }}
      >
        Terug
      </Button>
    </Box>
  );
};

export default PickUpPage;
