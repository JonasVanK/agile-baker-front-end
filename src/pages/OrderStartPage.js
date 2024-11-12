import React from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/system';
import { StaticDatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';

const OrderStartContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100%',
});

const FormContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
});

const OrderStartPage = () => {
  const navigate = useNavigate();
  const [error, setError] = React.useState(false);
  const [name, setName] = React.useState('');
  const [nameError, setNameError] = React.useState('');
  const [date, setDate] = React.useState(dayjs().add(1, 'd'));
  // const [dateError, setDateError] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(false);
    if (name === '') {
      setNameError('Vul de naam van de klant in.');
      setError(true);
    } else {
      setNameError('');
    }

    if (date === null) {
      // setDateError('Duid een datum aan.');
      setError(true);
    } else {
      // setDateError(null);
    }

    if (!error) {
      navigate('#');
    }
  };

  return (
    <OrderStartContainer>
      <Typography
        variant="h1"
        sx={{ fontSize: 50, marginBottom: 4, marginTop: 4 }}
      >
        Bestelling maken
      </Typography>

      <FormContainer>
        <form onSubmit={handleSubmit}>
          <TextField
            id="name"
            label="Naam klant"
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            color="black"
            error={!!nameError}
            helperText={nameError}
            sx={{ marginBottom: 4 }}
          />
          <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="nl">
            <StaticDatePicker
              label="test"
              orientation="landscape"
              value={date}
              view={'day'}
              disablePast
              localeText={{ clearButtonLabel: 'Empty' }}
              onChange={(e) => setDate(e)}
              sx={{ marginBottom: 0 }}
            />
          </LocalizationProvider>
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            sx={{ marginTop: 0, paddingTop: 3, paddingBottom: 3 }}
            fullWidth
          >
            Klaar
          </Button>
        </form>
      </FormContainer>
      <Button
        variant="contained"
        color="secondary"
        sx={{ marginTop: '2%', padding: 3 }}
        onClick={() => navigate('/landing')}
      >
        Terug
      </Button>
    </OrderStartContainer>
  );
};

export default OrderStartPage;
