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
    selectedMoney.push(money);
    setSelectedMoney(selectedMoney.sort((a, b) => b.value - a.value));
    console.log(selectedMoney);
  };

  // const handleRemoveProduct = (productId) => {
  //   setSelectedProducts((prev) => {
  //     const updated = { ...prev };
  //     if (updated[productId].count > 1) {
  //       updated[productId].count -= 1;
  //     } else {
  //       delete updated[productId];
  //     }
  //     return updated;
  //   });
  // };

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
