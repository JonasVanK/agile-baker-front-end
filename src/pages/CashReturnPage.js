import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  CardActionArea,
  CardMedia,
  List,
  Typography,
  Button,
  ListItem,
  CardActions,
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { BILLS, COINS } from '../services/Money'; // Custom hook abstraction for data fetching

const CashReturnContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.spacing(4),
  padding: theme.spacing(2),
}));

const SelectedMoneyGrid = styled(List)(() => ({
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  width: '100%',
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
  const idRef = useRef(0);

  // const calculateChange = (price, paidAmount) => {
  //   if (paidAmount < price) {
  //     return { error: 'Er werd te weinig betaald.' };
  //   }
  //
  //   let change = paidAmount - price;
  //   const changeDetails = [];
  //
  //   availableMoney.forEach((money) => {
  //     while (change >= money.value) {
  //       change = (change - money.value).toFixed(2); // Fix floating-point precision
  //       changeDetails.push({ ...money, id: idRef.current++ });
  //     }
  //   });
  //   setReturnMoney(changeDetails);
  // };

  const handleRemoveMoney = (value) => {
    setAvailableMoney((prevMoney) =>
      prevMoney.filter((money) => money.value !== value)
    );
  };

  useEffect(() => {
    if (cashReceived < price) {
      return { error: 'Er werd te weinig betaald.' };
    }

    let change = cashReceived - price;
    const changeDetails = [];

    availableMoney.forEach((money) => {
      while (change >= money.value) {
        change = (change - money.value).toFixed(2); // Fix floating-point precision
        changeDetails.push({ ...money, id: idRef.current++ });
      }
    });
    setReturnMoney(changeDetails);
  }, [availableMoney, cashReceived, price]);

  const handleReady = () => {
    navigate('/landing');
  };

  return (
    <CashReturnContainer>
      <Typography variant="h1" align="center">
        Cash Teruggeven
      </Typography>
      <SelectedMoneyGrid>
        {Object.values(returnMoney).map((bill) => (
          <ListItem
            sx={{
              width: bill.type === 'coin' ? '15%' : '30%',
            }}
            key={bill.id}
          >
            <MoneyCard>
              <CardMedia
                component="img"
                image={bill.image}
                alt={`Afbeelding van ${bill.value} Euro`}
              />
              <CardActions>
                <Button
                  size="small"
                  color="error"
                  onClick={() => handleRemoveMoney(bill.value)}
                >
                  Dit is er niet meer
                </Button>
              </CardActions>
            </MoneyCard>
          </ListItem>
        ))}
      </SelectedMoneyGrid>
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
