import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  CardActionArea,
  CardContent,
  CardMedia,
  CircularProgress,
  List,
  Typography,
  Button,
  ListItem,
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import useFetchProducts from '../hooks/useFetchProducts';
import { BILLS, COINS } from '../services/Money'; // Custom hook abstraction for data fetching

const CashReturnContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.spacing(4),
  padding: theme.spacing(2),
}));

const PaymentContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  gap: theme.spacing(4),
  padding: theme.spacing(2),
}));

const CoinContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
}));

const MoneyGrid = styled(List)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
  gap: theme.spacing(2),
  width: '100%',
  padding: 0,
}));

const SelectedMoneyGrid = styled(List)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
}));

const MoneyCard = styled(CardActionArea)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  backgroundColor: theme.palette.background.paper,
  '&:hover': {
    boxShadow: theme.shadows[4],
  },
}));

const CashReturnPage = () => {
  const navigate = useNavigate();
  const [availableMoney, setAvailableMoney] = useState([...BILLS, ...COINS]);
  const [returnMoney, setReturnMoney] = useState([]);
  const price = parseFloat(localStorage.getItem('totalPrice'));
  const cashReceived = parseFloat(localStorage.getItem('cashReceived'));

  const calculateChange = (price, paidAmount) => {
    if (paidAmount < price) {
      return { error: 'Er werd te weinig betaald.' };
    }

    let change = paidAmount - price;
    console.log(change);
    const changeDetails = [];

    // Combine and sort BILLS and COINS in descending order of value
    const denominations = [...BILLS, ...COINS].sort(
      (a, b) => b.value - a.value
    );

    denominations.forEach((money) => {
      while (change >= money.value) {
        change = (change - money.value).toFixed(2); // Fix floating-point precision
        changeDetails.push({ ...money, id: money++ });
      }
    });
    console.log(changeDetails);
    setReturnMoney(changeDetails);
  };

  useEffect(() => {
    calculateChange(price, cashReceived);
  }, []);

  const handleReady = () => {
    navigate('/cash/teruggeven');
  };

  return (
    <CashReturnContainer>
      <Typography variant="h1" align="center">
        Cash Teruggeven
      </Typography>
      <Button
        variant="contained"
        color="secondary"
        size="large"
        onClick={handleReady}
        sx={{ fontSize: '1.2rem', padding: '10px 20px' }}
      >
        Klaar
      </Button>
    </CashReturnContainer>
  );
};

export default CashReturnPage;
