import React, { useRef, useState } from 'react';
import {
  Box,
  CardActionArea,
  CardMedia,
  List,
  Typography,
  Button,
  ListItem,
  TextField,
} from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { BILLS, COINS } from '../services/Money'; // Custom hook abstraction for data fetching

const CashReceivedContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'stretch',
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
  width: '100%',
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
  // width: '100%',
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
      navigate('/cash/teruggeven');
    }
  };

  return (
    <CashReceivedContainer>
      <Typography
        variant="h1"
        align="center"
        sx={{
          mb: 0,
        }}
      >
        Cash Selecteren
      </Typography>
      <PaymentContainer>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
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
                sx={{ mb: 10, mt: 10, width: '50%', alignSelf: 'center' }}
              />
            </>
          )}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 5,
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
              justifyContent: 'center',
              alignItems: 'center',
              width: '40%',
              // border: 'solid 2px #333',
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
              </BillContainer>

              <CoinContainer>
                {COINS.map((coin) => (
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
    </CashReceivedContainer>
  );
};

export default CashRecievedPage;
