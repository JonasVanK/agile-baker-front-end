import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import { FetchWithToken } from '../services/DataBaseConnection';

const OverviewPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('nextDay'); // Default filter
  const [title, setTitle] = useState('Orders for Tomorrow');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        let query;

        // Dynamically set the query based on the filter
        switch (filter) {
          case 'nextDay':
            query = `
              query {
                getOrdersByDate(date: "${getNextDayDate()}") {
                  id
                  order_date
                  people {
                    first_name
                    last_name
                  }
                }
              }
            `;
            setTitle('Orders for Tomorrow');
            break;

          case 'nextNextDay':
            query = `
              query {
                getOrdersByDate(date: "${getNextNextDayDate()}") {
                  id
                  order_date
                  people {
                    first_name
                    last_name
                  }
                }
              }
            `;
            setTitle('Orders for the Day After Tomorrow');
            break;

          case 'siteOrders':
            query = `
              query {
                getDefaultOrdersBySite(id: 1) {
                  id
                  products {
                    product_name
                    amount
                  }
                }
              }
            `;
            setTitle('Site Orders');
            break;

          case 'weekOrders':
            query = `
              query {
                getDefaultOrdersByDayOfWeek(day_of_week: "monday") {
                  id
                  products {
                    product_name
                    amount
                  }
                }
              }
            `;
            setTitle('Week Orders');
            break;

          default:
            break;
        }

        const data = await FetchWithToken(query);
        console.log('Response:', data);

        // Extract orders from response
        const formattedOrders =
          data.getOrdersByDate ||
          data.getDefaultOrdersBySite ||
          data.getDefaultOrdersByDayOfWeek ||
          [];
        setOrders(formattedOrders);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError(true);
        setLoading(false);
      }
    };

    fetchOrders();
  }, [filter]);

  const getNextDayDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().split('T')[0];
  };

  const getNextNextDayDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 2);
    return date.toISOString().split('T')[0];
  };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
      >
        <Typography color="error">
          Failed to fetch orders. Please try again later.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 4, backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <Typography variant="h2" align="center" sx={{ marginBottom: 4 }}>
        {title}
      </Typography>

      {/* Filter Selection */}
      <FormControl fullWidth sx={{ marginBottom: 4 }}>
        <InputLabel id="filter-label">Filter</InputLabel>
        <Select
          labelId="filter-label"
          value={filter}
          onChange={handleFilterChange}
          label="Filter"
        >
          <MenuItem value="nextDay">Next Day Orders</MenuItem>
          <MenuItem value="nextNextDay">Next Next Day Orders</MenuItem>
          <MenuItem value="siteOrders">Site Orders</MenuItem>
          <MenuItem value="weekOrders">Week Orders</MenuItem>
        </Select>
      </FormControl>

      {/* Orders List */}
      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          padding: 2,
        }}
      >
        {orders.length === 0 ? (
          <Typography align="center" color="textSecondary">
            No orders found.
          </Typography>
        ) : (
          orders.map((order) => (
            <Box
              key={order.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 2,
                borderBottom: '1px solid #ddd',
                ' &:last-child': { borderBottom: 'none' },
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                {order.people
                  ? `${order.people.first_name} ${order.people.last_name}`
                  : 'Site Order'}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {filter === 'nextDay' || filter === 'nextNextDay'
                  ? `Order Date: ${order.order_date}`
                  : 'Custom Order'}
              </Typography>
            </Box>
          ))
        )}
      </Box>
    </Box>
  );
};
export default OverviewPage;
