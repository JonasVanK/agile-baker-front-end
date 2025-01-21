import React, { useRef, useState } from 'react';
import {
  Box,
  CardMedia,
  Typography,
  Button,
  ListItem,
  TextField,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { bills, coins } from '../utils/Money';
import {
  BillContainer,
  CashDisplayContainer,
  CoinContainer,
  MoneyCard,
  MoneyGrid,
  PaymentContainer,
  SelectedMoneyGrid,
} from '../components/CashSystem';

const CashReceivedPage = () => {
  const navigate = useNavigate();
  const [selectedMoney, setSelectedMoney] = useState([]);
  const [error, setError] = useState('');
  const [manualPrice, setManualPrice] = useState(0);
  const idRef = useRef(0);
  const employeeDifficulty = JSON.parse(
    localStorage.getItem('selectedCashier')
  ).difficulty;

  const handleAddMoney = (money) => {
    const updatedMoney = [
      ...selectedMoney,
      { ...money, id: idRef.current++ },
    ].sort((a, b) => b.value - a.value);
    setSelectedMoney(updatedMoney);
  };

  const handleRemoveMoney = (id) => {
    setSelectedMoney(selectedMoney.filter((money) => money.id !== id));
  };

  const handleReady = () => {
    let cashReceived;
    if (employeeDifficulty) {
      cashReceived = selectedMoney.reduce(
        (total, money) => total + money.value,
        0
      );
    } else {
      cashReceived = manualPrice;
    }

    if (cashReceived < parseFloat(localStorage.getItem('totalPrice'))) {
      setError(
        `Je hebt € ${(localStorage.getItem('totalPrice') - cashReceived).toFixed(2)} te weinig ontvangen.`
      );
    } else {
      setError('');
      localStorage.setItem('cashReceived', cashReceived);
      navigate('/geld/teruggeven');
    }
  };

  return (
    <CashDisplayContainer>
      <Typography
        variant="h1"
        align="center"
        sx={{
          mb: 0,
        }}
      >
        Geld Selecteren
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
              <Typography variant="h2" align="center">
                Geselecteerd geld
              </Typography>
              <Typography
                variant="h3"
                align="center"
                sx={{
                  pb: 1,
                  borderBottom: '2px solid #ddd',
                }}
              >
                Te betalen: €{' '}
                {parseFloat(localStorage.getItem('totalPrice')).toFixed(2)}
              </Typography>
              <SelectedMoneyGrid>
                {Object.values(selectedMoney).map((bill) => (
                  <ListItem
                    sx={{
                      width: bill.type === 'coin' ? '15%' : '30%',
                    }}
                    key={bill.id}
                  >
                    <MoneyCard
                      onClick={() => handleRemoveMoney(bill.id)}
                      sx={{
                        borderRadius: bill.type === 'coin' ? '100%' : 0,
                      }}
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
                Te betalen: €{' '}
                {parseFloat(localStorage.getItem('totalPrice')).toFixed(2)}
              </Typography>
              <TextField
                id="cashReceived"
                label="Ontvangen geld"
                variant="outlined"
                fullWidth
                margin="normal"
                value={manualPrice}
                onChange={(e) => setManualPrice(e.target.value)}
                onFocus={(event) => {
                  event.target.select();
                }}
                color="black"
                InputLabelProps={{
                  style: { color: 'black' },
                }}
                sx={{ mb: 10, mt: 10, width: '50%', alignSelf: 'center' }}
              />
            </>
          )}
          {error ? (
            <Typography
              variant="body1"
              color="error"
              sx={{ mt: 2, fontSize: '1.5rem', alignSelf: 'center' }}
            >
              {error}
            </Typography>
          ) : (
            <></>
          )}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 5,
              mt: 2,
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
              Ontvangen geld
            </Typography>
            <MoneyGrid>
              <BillContainer>
                {bills.map((bill) => (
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
              </BillContainer>

              <CoinContainer>
                {coins.map((coin) => (
                  <ListItem
                    key={coin.value}
                    sx={{
                      padding: 0.5,
                    }}
                  >
                    <MoneyCard
                      sx={{
                        width: '100%',
                        borderRadius: '100%',
                      }}
                      onClick={() => handleAddMoney(coin)}
                    >
                      <CardMedia
                        component="img"
                        image={coin.image}
                        alt={`Afbeelding van ${coin.value} Euro`}
                        sx={{
                          borderRadius: '100%',
                        }}
                      />
                    </MoneyCard>
                  </ListItem>
                ))}
              </CoinContainer>
            </MoneyGrid>
          </Box>
        ) : (
          <></>
        )}
      </PaymentContainer>
    </CashDisplayContainer>
  );
};

export default CashReceivedPage;
