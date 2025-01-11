import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  CardActionArea,
  CardMedia,
  List,
  Typography,
  Button,
  ListItem,
  Modal,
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

const PaymentContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'stretch',
  gap: theme.spacing(4),
  padding: theme.spacing(2),
}));

const BillContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  flexWrap: 'wrap',
  width: '70%',
  gap: 5,
}));

const CoinContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  flexWrap: 'wrap',
  width: '25%',
}));

const MoneyGrid = styled(List)(() => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-around',
  // gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
  // gap: theme.spacing(2),
  width: '100%',
  padding: 0,
}));

const SelectedMoneyGrid = styled(List)(() => ({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'flex-start',
  flexWrap: 'wrap',
  flexGrow: 1,
}));

const MoneyCard = styled(CardActionArea)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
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
  const [showSuccess, setShowSuccess] = useState(false);
  const price = parseFloat(localStorage.getItem('totalPrice'));
  const cashReceived = parseFloat(localStorage.getItem('cashReceived'));
  const idRef = useRef(0);

  const handleRemoveMoney = (money) => {
    setAvailableMoney((prevMoney) =>
      prevMoney.filter((item) => item.value !== money.value)
    );

    if (money.type === 'bill') {
      const updatedBills = registryBills.map((bill) => {
        if (bill.value === parseInt(money.value, 10)) {
          return { ...bill, isPresent: true }; // Add `isPresent: true` to the matching object
        }
        return bill; // Keep other objects unchanged
      });
      setRegistryBills(updatedBills);
    } else {
      const updatedCoins = registryCoins.map((coin) => {
        if (coin.value === parseFloat(money.value)) {
          return { ...coin, isPresent: true }; // Add `isPresent: true` to the matching object
        }
        return coin; // Keep other objects unchanged
      });
      setRegistryCoins(updatedCoins);
    }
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
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate('/landing');
    }, 2000);
  };

  return (
    <CashReturnContainer>
      <Typography
        variant="h1"
        align="center"
        sx={{
          mb: 0,
        }}
      >
        Cash Teruggeven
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
            Terug te geven: € {(cashReceived - price).toFixed(2)}
          </Typography>
          <SelectedMoneyGrid>
            {Object.values(returnMoney).map((bill) => (
              <ListItem
                sx={{
                  width: bill.type === 'coin' ? '15%' : '30%',
                }}
                key={bill.id}
              >
                <MoneyCard
                  sx={{
                    borderRadius: bill.type === 'coin' ? '100%' : 0,
                  }}
                  onClick={() => handleRemoveMoney(bill.id)}
                >
                  <CardMedia
                    component="img"
                    image={bill.image}
                    alt={`Afbeelding van ${bill.value} Euro`}
                    sx={{
                      borderRadius: bill.type === 'coin' ? '100%' : 0,
                    }}
                  />
                </MoneyCard>
              </ListItem>
            ))}
          </SelectedMoneyGrid>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => navigate(-1)}
              sx={{ fontSize: '1.2rem', padding: '10px 20px' }}
            >
              Terug
            </Button>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={handleReady}
              sx={{ fontSize: '1.2rem', padding: '10px 20px' }}
            >
              Klaar
            </Button>
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            pl: 2,
            pr: 2,
            pb: 2,
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: 3,
            width: '40%',
            // border: 'solid 2px #333',
            borderRadius: 3,
            boxShadow:
              '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
          }}
        >
          <Typography variant="h2" align="center">
            Niet in de kassa
          </Typography>
          <MoneyGrid>
            <BillContainer>
              {registryBills.map((bill) => (
                <li key={bill.value}>
                  <MoneyCard onClick={() => handleRemoveMoney(bill)}>
                    <CardMedia
                      component="img"
                      image={bill.image}
                      alt={`Afbeelding van ${bill.value} Euro`}
                      sx={{
                        background: 'gray',
                      }}
                    />
                    {bill.isPresent ? (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 1,
                          left: 1,
                          width: '100%',
                          height: '100%',
                          pointerEvents: 'none', // Allows clicks to pass through
                        }}
                      >
                        {/* First diagonal line */}
                        <Box
                          sx={{
                            position: 'absolute',
                            top: -3,
                            left: 0,
                            width: '115%',
                            height: '5px', // Thickness of the line
                            backgroundColor: 'red',
                            transform: 'rotate(28deg)',
                            transformOrigin: 'top left',
                          }}
                        />
                      </Box>
                    ) : (
                      <></>
                    )}
                  </MoneyCard>
                </li>
              ))}
            </BillContainer>

            <CoinContainer>
              {registryCoins.map((coin) => (
                <ListItem
                  key={coin.value}
                  sx={{
                    // width: '50%',
                    padding: 0.5,
                  }}
                >
                  <MoneyCard
                    sx={{
                      width: '100%',
                      borderRadius: '100%',
                    }}
                    onClick={() => handleRemoveMoney(coin)}
                  >
                    <CardMedia
                      component="img"
                      image={coin.image}
                      alt={`Afbeelding van ${coin.value} Euro`}
                      sx={{
                        borderRadius: '100%',
                      }}
                    />
                    {coin.isPresent ? (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 1,
                          left: 1,
                          width: '100%',
                          height: '100%',
                          pointerEvents: 'none', // Allows clicks to pass through
                        }}
                      >
                        {/* First diagonal line */}
                        <Box
                          sx={{
                            position: 'absolute',
                            top: '10%',
                            left: '10%',
                            width: '110%',
                            height: '5px', // Thickness of the line
                            backgroundColor: 'red',
                            transform: 'rotate(45deg)',
                            transformOrigin: 'top left',
                          }}
                        />
                      </Box>
                    ) : (
                      <></>
                    )}
                  </MoneyCard>
                </ListItem>
              ))}
            </CoinContainer>
          </MoneyGrid>
        </Box>
      </PaymentContainer>
      <Modal open={showSuccess}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 300,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            textAlign: 'center',
          }}
        >
          <Typography variant="h4">Betaling geslaagd</Typography>
        </Box>
      </Modal>
    </CashReturnContainer>
  );
};

export default CashReturnPage;
