import React, { useEffect, useRef, useState } from 'react';
import { styled } from '@mui/system';
import {
  Box,
  CardMedia,
  Typography,
  Button,
  ListItem,
  Modal,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { BILLS, COINS } from '../services/Money';
import {
  BillContainer,
  CashDisplayContainer,
  CoinContainer,
  MoneyCard,
  MoneyGrid,
  PaymentContainer,
  SelectedMoneyGrid,
} from '../components/CashSystem';

const CashReturnPage = () => {
  const navigate = useNavigate();
  const [availableMoney, setAvailableMoney] = useState([...BILLS, ...COINS]);
  const [availableHistory, setAvailableHistory] = useState([]);
  const [returnMoney, setReturnMoney] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [returnHistory, setReturnHistory] = useState([]);
  const price = parseFloat(localStorage.getItem('totalPrice'));
  const cashReceived = parseFloat(localStorage.getItem('cashReceived'));
  const [error, setError] = useState('');
  const idRef = useRef(0);
  const employeeDifficulty = JSON.parse(
    localStorage.getItem('selectedCashier')
  ).difficulty;

  const handleChangeMoney = (money) => {
    const valueToFind = money.value;

    if (money.value === 0.05) {
      setError('5 Eurocent kan je niet wisselen. Vraag om hulp.');
    } else {
      setError('');
      const foundItemIndex = returnMoney.findIndex(
        (bill) => bill.value === valueToFind
      );

      if (foundItemIndex !== -1) {
        const updatedReturnMoney = returnMoney.filter(
          (bill, index) => index !== foundItemIndex
        );

        const updatedAvailableMoney = availableMoney.filter(
          (item) => item.value !== money.value
        );

        let change = money.value;
        const changeDetails = [];

        updatedAvailableMoney.forEach((money) => {
          while (change >= money.value) {
            change = (change - money.value).toFixed(2);
            changeDetails.push({ ...money, id: idRef.current++ });
          }
        });
        const newReturnMoney = [...updatedReturnMoney, ...changeDetails].sort(
          (a, b) => b.value - a.value
        );
        setReturnMoney(newReturnMoney);
        setAvailableMoney(updatedAvailableMoney);
        setReturnHistory((prev) => [...prev, [...newReturnMoney]]);
        setAvailableHistory((prev) => [...prev, [...updatedAvailableMoney]]);
      }
    }
  };

  const handleUndo = () => {
    if (returnHistory.length !== 1) {
      returnHistory.pop();
      const prevReturn = returnHistory.at(-1);
      availableHistory.pop();
      const prevAvailable = availableHistory.at(-1);

      setReturnMoney(prevReturn);
      setAvailableMoney(prevAvailable);
    }
  };

  useEffect(() => {
    if (cashReceived < price) {
      return { error: 'Er werd te weinig betaald.' };
    }

    let change = cashReceived - price;
    const changeDetails = [];

    [...BILLS, ...COINS].forEach((money) => {
      while (change >= money.value) {
        change = (change - money.value).toFixed(2);
        changeDetails.push({ ...money, id: idRef.current++ });
      }
    });
    setReturnMoney(changeDetails);
    setReturnHistory([changeDetails]);
    setAvailableHistory([[...BILLS, ...COINS]]);
  }, [cashReceived, price]);

  const handleReady = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate('/landing');
    }, 2000);
  };

  return (
    <CashDisplayContainer>
      <Typography variant="h1" align="center" sx={{ mb: 0 }}>
        Cash Teruggeven
      </Typography>
      <PaymentContainer
        sx={{ justifyContent: employeeDifficulty ? 'space-between' : 'center' }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: employeeDifficulty ? '100%' : '50%',
            pl: 2,
            pr: 2,
            pb: 2,
            borderRadius: 3,
            boxShadow:
              '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
          }}
        >
          {employeeDifficulty ? (
            <>
              <Typography
                variant="h2"
                align="center"
                sx={{ pb: 1, borderBottom: '2px solid #ddd' }}
              >
                Terug te geven: € {(cashReceived - price).toFixed(2)}
              </Typography>
              <SelectedMoneyGrid>
                {Object.values(returnMoney).map((bill) => (
                  <ListItem
                    sx={{ width: bill.type === 'coin' ? '15%' : '30%' }}
                    key={bill.id}
                  >
                    <MoneyCard
                      sx={{ borderRadius: bill.type === 'coin' ? '100%' : 0 }}
                    >
                      <CardMedia
                        component="img"
                        image={bill.image}
                        alt={`Afbeelding van ${bill.value} Euro`}
                        sx={{ borderRadius: bill.type === 'coin' ? '100%' : 0 }}
                      />
                    </MoneyCard>
                  </ListItem>
                ))}
              </SelectedMoneyGrid>
            </>
          ) : (
            <>
              <Typography
                variant="h2"
                align="center"
                sx={{
                  mt: 2,
                  pb: 1,
                  borderBottom: '2px solid #ddd',
                }}
              >
                Terug te geven:
              </Typography>
              <Typography variant="h2" align="center" sx={{ mt: 10, mb: 10 }}>
                € {(cashReceived - price).toFixed(2)}
              </Typography>
            </>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => navigate(-1)}
              sx={{ fontSize: '1.2rem', padding: '10px 20px' }}
            >
              Terug
            </Button>
            {error ? (
              <Typography
                variant="body1"
                color="error"
                sx={{ mt: 2, fontSize: '1.5rem' }}
              >
                {error}
              </Typography>
            ) : (
              <></>
            )}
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
        {employeeDifficulty ? (
          <Box
            sx={{
              display: 'flex',
              pl: 2,
              pr: 2,
              pb: 2,
              flexDirection: 'column',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: 2,
              width: '40%',
              borderRadius: 3,
              boxShadow:
                '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
            }}
          >
            <Typography
              variant="h2"
              align="center"
              sx={{ mb: 1, pb: 1, borderBottom: '2px solid #ddd' }}
            >
              Niet in de kassa
            </Typography>
            <MoneyGrid>
              <BillContainer>
                {BILLS.map((bill) => (
                  <li key={bill.value}>
                    <MoneyCard onClick={() => handleChangeMoney(bill)}>
                      <CardMedia
                        component="img"
                        image={bill.image}
                        alt={`Afbeelding van ${bill.value} Euro`}
                        sx={{ background: 'gray' }}
                      />
                    </MoneyCard>
                  </li>
                ))}
              </BillContainer>

              <CoinContainer>
                {COINS.map((coin) => (
                  <ListItem key={coin.value} sx={{ padding: 0.5 }}>
                    <MoneyCard
                      sx={{ width: '100%', borderRadius: '100%' }}
                      onClick={() => handleChangeMoney(coin)}
                    >
                      <CardMedia
                        component="img"
                        image={coin.image}
                        alt={`Afbeelding van ${coin.value} Euro`}
                        sx={{ borderRadius: '100%' }}
                      />
                    </MoneyCard>
                  </ListItem>
                ))}
              </CoinContainer>
            </MoneyGrid>
            <Button
              variant="contained"
              color="error"
              size="large"
              onClick={handleUndo}
              sx={{ fontSize: '1.2rem', padding: '10px 20px' }}
            >
              Stap terug
            </Button>
          </Box>
        ) : (
          <></>
        )}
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
    </CashDisplayContainer>
  );
};

export default CashReturnPage;
