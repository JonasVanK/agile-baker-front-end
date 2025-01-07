import React, { useState } from 'react';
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

const CashReceivedContainer = styled(Box)(({ theme }) => ({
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
  alignItems: 'center',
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

const CashRecievedPage = () => {
  const navigate = useNavigate();
  const [selectedMoney, setSelectedMoney] = useState([]);

  const handleAddMoney = (money) => {
    const updatedMoney = [...selectedMoney, money].sort(
      (a, b) => b.value - a.value
    );
    setSelectedMoney(updatedMoney);
    console.log(selectedMoney);
  };

  const handleRemoveMoney = (value) => {
    const updatedMoney = selectedMoney.filter((money) => money.value !== value);
    setSelectedMoney(updatedMoney);
  };

  const handleReady = () => {
    navigate('/bestelling/kassabeheerder');
  };

  return (
    <CashReceivedContainer>
      <Typography variant="h1" align="center">
        Cash Selecteren
      </Typography>
      <PaymentContainer>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
          }}
        >
          <Typography variant="h2" align="center">
            Geselecteerde producten
          </Typography>
          <MoneyGrid>
            {Object.values(selectedMoney).map((bill) => (
              <ListItem key={bill.value}>
                <MoneyCard onClick={() => handleRemoveMoney(bill.value)}>
                  <CardMedia
                    component="img"
                    image={bill.image}
                    alt={`Afbeelding van ${bill.value} Euro`}
                  />
                </MoneyCard>
              </ListItem>
            ))}
          </MoneyGrid>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            width: '20%',
          }}
        >
          <Typography variant="h2" align="center">
            Geld
          </Typography>
          <MoneyGrid>
            {BILLS.map((bill) => (
              <li key={bill.value}>
                <MoneyCard onClick={() => handleAddMoney(bill)}>
                  <CardMedia
                    component="img"
                    image={bill.image}
                    alt={`Afbeelding van ${bill.value} Euro`}
                  />
                </MoneyCard>
              </li>
            ))}

            <CoinContainer>
              {COINS.map((coin) => (
                <ListItem
                  key={coin.value}
                  sx={{
                    width: '50%',
                    padding: 0.5,
                  }}
                >
                  <MoneyCard
                    sx={{
                      width: '100%',
                    }}
                    onClick={() => handleAddMoney(coin)}
                  >
                    <CardMedia
                      component="img"
                      image={coin.image}
                      alt={`Afbeelding van ${coin.value} Euro`}
                    />
                  </MoneyCard>
                </ListItem>
              ))}
            </CoinContainer>
          </MoneyGrid>
        </Box>
      </PaymentContainer>
    </CashReceivedContainer>
  );
};

export default CashRecievedPage;
