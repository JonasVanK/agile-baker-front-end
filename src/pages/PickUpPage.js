import React, { useCallback, useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Button,
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import RefreshAccessToken from '../components/DataBaseConnection';
import DataBaseConnection from '../components/DataBaseConnection';

const PickUpContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.default,
}));

const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

const OrderCard = styled(Paper)(({ theme }) => ({
  width: '100%',
  maxWidth: '600px',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  display: 'flex',
  flexDirection: 'column',
}));

const PickUpPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  // const refreshAccessToken = useCallback(async () => {
  //   try {
  //     const response = await fetch(
  //       `${process.env.REACT_APP_API_URL}/refresh-tokens`,
  //       {
  //         method: 'POST',
  //         credentials: 'include',
  //       }
  //     );
  //
  //     if (!response.ok) {
  //       throw new Error('Failed to refresh token');
  //     }
  //
  //     const { accessToken } = await response.json();
  //     localStorage.setItem('accessToken', accessToken);
  //     return accessToken;
  //   } catch (err) {
  //     console.error('Error refreshing token:', err);
  //     navigate('/');
  //     return null;
  //   }
  // }, [navigate]);

  // useCallback((navigate) => {
  //   return RefreshAccessToken(navigate);
  // }, []);

  const fetchWithToken = useCallback(
    async (query) => {
      try {
        const accessToken = localStorage.getItem('accessToken');

        const response = await fetch(
          `${process.env.REACT_APP_API_URL}/graphql`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({ query }),
            credentials: 'include',
          }
        );

        if (response.status === 401) {
          const newAccessToken = await DataBaseConnection();
          if (newAccessToken) {
            return fetchWithToken(query);
          } else {
            throw new Error('Unable to refresh token');
          }
        }

        const result = await response.json();
        if (result.errors) {
          throw new Error('GraphQL query failed');
        }

        return result.data;
      } catch (err) {
        console.error(err);
        throw err;
      }
    },
    [] //RefreshAccesToken
  );

  useEffect(() => {
    const fetchOrdersByDate = async () => {
      try {
        // const today = new Date().toISOString().split('T')[0];
        const query = `
          query {
            getOrders {
              id
              price
              payed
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

        const data = await fetchWithToken(query);
        setOrders(data.getOrders);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }
    };

    fetchOrdersByDate();
  }, [fetchWithToken]);

  if (loading) {
    return (
      <PickUpContainer>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading orders...
        </Typography>
      </PickUpContainer>
    );
  }

  if (error) {
    return (
      <PickUpContainer>
        <Typography variant="h6" color="error">
          Failed to load orders. Please try again later.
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
        <title>Afhalen | Vwz kompas</title>
      </Helmet>
      <Typography
        variant="h1"
        sx={{
          mb: 4,
          fontSize: { xs: '2rem', sm: '3rem' }, // Adjust font size for different screen sizes
        }}
      >
        Orders for {new Date().toLocaleDateString()}
      </Typography>
      {orders.map((order) => (
        <article key={order.id}>
          <OrderCard>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.5rem', sm: '2rem' }, // Adjust font size for different screen sizes
              }}
            >
              Order ID: {order.id}
            </Typography>
            <Typography variant="body1">
              Total Price: ${order.price.toFixed(2)}
            </Typography>
            <Typography variant="body1">
              Status: {order.completed ? 'Completed' : 'Pending'}
            </Typography>
            <Typography variant="body1">Date: {order.order_date}</Typography>
            <Box sx={{ mt: 2 }}>
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: '1rem', sm: '1.5rem' },
                }}
              >
                Products
                <span style={visuallyHidden}>for order {order.id}</span>:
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
                  <Typography>${product.price.toFixed(2)}</Typography>
                  <Typography>Amount: {product.amount}</Typography>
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
