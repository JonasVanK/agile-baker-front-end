import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { FetchWithToken } from '../services/DataBaseConnection';

const OverviewPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState('nextDay');
  const [title, setTitle] = useState('Bestellingen voor Morgen');
  const [noOrdersMessage, setNoOrdersMessage] = useState('');
  const [sites, setSites] = useState([]);
  const navigate = useNavigate();

  const getDateByDayOfWeek = (day) => {
    const daysOfWeek = {
      monday: 1,
      tuesday: 2,
      wednesday: 3,
      thursday: 4,
      friday: 5,
      saturday: 6,
      sunday: 0,
    };
    const date = new Date();
    const currentDay = date.getDay();
    const diff = (daysOfWeek[day] + 7 - currentDay) % 7;
    date.setDate(date.getDate() + diff);
    return date.toISOString().split('T')[0];
  };

  useEffect(() => {
    const fetchSites = async () => {
      try {
        const siteQuery = `
          query {
            getSites {
              id
              name
            }
          }
        `;
        const siteData = await FetchWithToken(siteQuery);
        setSites(siteData.getSites);
      } catch (err) {
        console.error('Fout bij het ophalen van sites:', err);
      }
    };

    fetchSites();
  }, []);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError(false);
        setNoOrdersMessage('');
        let query;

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
                  products {
                    product_name
                    amount
                  }
                }
              }
            `;
            setTitle('Bestellingen voor Morgen');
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
                  products {
                    product_name
                    amount
                  }
                }
              }
            `;
            setTitle('Bestellingen voor Overmorgen');
            break;

          case 'siteOrders': {
            if (sites.length === 0) {
              setLoading(false);
              setNoOrdersMessage('Geen sites gevonden.');
              return;
            }
            const siteOrders = await Promise.all(
              sites.map(async (site) => {
                const siteOrderQuery = `
                  query {
                    getDefaultOrdersBySite(id: ${site.id}) {
                      id
                      day_of_week
                      products {
                        product_name
                        amount
                      }
                    }
                  }
                `;
                const siteOrderData = await FetchWithToken(siteOrderQuery);
                return {
                  siteName: site.name,
                  orders: siteOrderData.getDefaultOrdersBySite || [],
                };
              })
            );
            setOrders(siteOrders);
            setTitle('Site Bestellingen');
            setLoading(false);
            return;
          }

          case 'weekOrders': {
            const daysOfWeek = [
              'monday',
              'tuesday',
              'wednesday',
              'thursday',
              'friday',
              'saturday',
              'sunday',
            ];
            const weekOrders = await Promise.all(
              daysOfWeek.map(async (day) => {
                const weekOrderQuery = `
        query {
          getOrdersByDate(date: "${getDateByDayOfWeek(day)}") {
            id
            order_date
            products {
              product_name
              amount
            }
          }
        }
      `;
                try {
                  const weekOrderData = await FetchWithToken(weekOrderQuery);
                  return {
                    day,
                    date: getDateByDayOfWeek(day),
                    orders: weekOrderData.getOrdersByDate || [],
                  };
                } catch {
                  return {
                    day,
                    date: getDateByDayOfWeek(day),
                    orders: [],
                  };
                }
              })
            );
            const sortedWeekOrders = weekOrders.sort(
              (a, b) => new Date(a.date) - new Date(b.date)
            );

            setOrders(
              sortedWeekOrders.flatMap((e) =>
                e.orders.map((order) => ({ ...order, date: e.date }))
              )
            );
            setTitle('Week Bestellingen');
            setLoading(false);
            return;
          }

          default:
            break;
        }

        const data = await FetchWithToken(query);
        const formattedOrders =
          data.getOrdersByDate || data.getDefaultOrdersByDayOfWeek || [];

        if (formattedOrders.length === 0) {
          setNoOrdersMessage('Geen bestellingen gevonden voor deze filter.');
        }

        setOrders(formattedOrders);
        setLoading(false);
      } catch (err) {
        console.error('Fout bij het ophalen van bestellingen:', err);
        if (
          err.message.includes('Failed to fetch orders, no orders to fetch') ||
          err.message.includes(
            'Failed to fetch default orders, no default orders to fetch'
          )
        ) {
          setNoOrdersMessage('Geen bestellingen gevonden voor dit filter.');
        } else {
          setError(true);
        }
        setLoading(false);
      }
    };

    fetchOrders();
  }, [filter, sites]);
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
    setOrders([]);
    setFilter(event.target.value);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Intl.DateTimeFormat('nl-NL', options).format(
      new Date(dateString)
    );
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

  return (
    <Box sx={{ padding: 4, backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <Typography variant="h2" align="center" sx={{ marginBottom: 4 }}>
        {title}
      </Typography>

      <FormControl fullWidth sx={{ marginBottom: 4 }}>
        <InputLabel id="filter-label">Filter</InputLabel>
        <Select
          labelId="filter-label"
          value={filter}
          onChange={handleFilterChange}
          label="Filter"
          variant={'outlined'}
        >
          <MenuItem value="nextDay">Bestellingen voor Morgen</MenuItem>
          <MenuItem value="nextNextDay">Bestellingen voor Overmorgen</MenuItem>
          <MenuItem value="siteOrders">Site Bestellingen</MenuItem>
          <MenuItem value="weekOrders">Week Bestellingen</MenuItem>
        </Select>
      </FormControl>

      <Box
        sx={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          padding: 2,
        }}
      >
        {error ? (
          <Typography align="center" color="error">
            Fout bij het ophalen van bestellingen. Probeer het later opnieuw.
          </Typography>
        ) : noOrdersMessage ? (
          <Typography align="center" color="textSecondary">
            {noOrdersMessage}
          </Typography>
        ) : filter === 'siteOrders' ? (
          orders.map((siteOrder) => (
            <Box key={siteOrder.siteName}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {siteOrder.siteName}
              </Typography>
              {siteOrder.orders.length === 0 ? (
                <Typography align="center" color="textSecondary">
                  Geen bestellingen gevonden voor deze site.
                </Typography>
              ) : (
                siteOrder.orders.map((order) => (
                  <Box
                    key={order.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: 2,
                      borderBottom: '1px solid #ddd',
                      width: '45%',
                      ' &:last-child': { borderBottom: 'none' },
                    }}
                  >
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                      {order.products.map((product) => (
                        <span key={product.product_name}>
                          {product.product_name} ({product.amount}) <br />
                        </span>
                      ))}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {order.day_of_week}
                    </Typography>
                  </Box>
                ))
              )}
            </Box>
          ))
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
              <Box>
                <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                  {order.people
                    ? `${order.people.first_name} ${order.people.last_name}`
                    : 'Bestelling'}
                </Typography>
                {order.products.map((product) => (
                  <Typography key={product.product_name} variant="body2">
                    {product.product_name} ({product.amount})
                  </Typography>
                ))}
              </Box>
              <Typography variant="body2" color="textSecondary">
                {filter === 'weekOrders'
                  ? `Datum: ${formatDate(order.date)}`
                  : filter === 'nextDay' || filter === 'nextNextDay'
                    ? `Besteldatum: ${formatDate(order.order_date)}`
                    : 'Aangepaste Bestelling'}
              </Typography>
            </Box>
          ))
        )}
      </Box>

      <Button
        variant="contained"
        color="secondary"
        size="large"
        onClick={() => navigate(-1)}
        sx={{ marginTop: 4 }}
      >
        Terug
      </Button>
    </Box>
  );
};

export default OverviewPage;
