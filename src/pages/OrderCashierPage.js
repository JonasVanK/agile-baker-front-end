import React, { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { FetchWithToken } from '../services/DataBaseConnection';
import { useLocation, useNavigate } from 'react-router-dom';
import CashierCard from '../components/CashierCard';

const OrderCashierPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { flow } = location.state || {};
  const [cashiers, setCashiers] = useState([]);
  const [selectedCashier, setSelectedCashier] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCashiers = async () => {
      try {
        const query = `
          query {
            getEmployees {
              id
              first_name
              last_name
            }
          }
        `;
        const data = await FetchWithToken(query);

        const cashiersWithImages = data.getEmployees.map((cashier) => {
          let image;
          switch (cashier.first_name.toLowerCase()) {
            case 'jonas':
              image = '/images/jonas.png';
              break;
            case 'lieven':
              image = '/images/lieven.jpg';
              break;
            case 'steven':
              image = '/images/steven.jpg';
              break;
            default:
              image = '/images/john_doe.png'; // Fallback image
          }
          return { ...cashier, image };
        });

        setCashiers(cashiersWithImages);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };

    fetchCashiers();
  }, []);

  const handleSelectCashier = (cashier) => {
    setSelectedCashier(cashier);
  };

  const handleReady = () => {
    if (selectedCashier) {
      localStorage.setItem('selectedCashier', JSON.stringify(selectedCashier));
      if (flow === 'order') {
        navigate('/bestelling/afronden');
      } else {
        navigate('/PaymentSelectionPage');
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h5">Loading...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 4 }}>
      <Typography
        variant="h1"
        align="center"
        sx={{
          fontSize: { xs: '2rem', sm: '3rem' }, // Responsive font size
          mb: 4,
        }}
      >
        Wie regelt deze bestelling nu?
      </Typography>

      {/* Cashiers grid */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          justifyContent: 'center',
        }}
      >
        {cashiers.map((cashier) => (
          <CashierCard
            key={cashier.id}
            cashier={cashier}
            isSelected={selectedCashier?.id === cashier.id}
            onSelect={handleSelectCashier}
          />
        ))}
      </Box>

      {/* Ready button */}
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button
          variant="contained"
          color="success"
          size="large"
          onClick={handleReady}
          disabled={!selectedCashier}
          sx={{ fontSize: '1.2rem', padding: '10px 20px' }}
        >
          Klaar
        </Button>
      </Box>
    </Box>
  );
};

export default OrderCashierPage;
