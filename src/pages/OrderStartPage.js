import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/system';
import CustomWeekPicker from '../components/WeekPicker';
import { format } from 'date-fns';
import { Helmet } from 'react-helmet';
import { format } from 'date-fns';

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
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [date, setDate] = useState(null);
  const [day, setDay] = useState(null);
  const [dateError, setDateError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    let error = false;
    if (name === '') {
      setNameError('Vul de naam van de klant in.');
      error = true;
    } else {
      setNameError('');
    }

    if (date === null) {
      setDateError('Duid een datum aan.');
      error = true;
    } else {
      setDateError(null);
    }

    if (!error) {
      localStorage.setItem('name', name);
      localStorage.setItem('date', date);
      localStorage.setItem('day', day);
      navigate('/bestelling/selecteer');
    }
  };

  return (
    <OrderStartContainer>
      <Helmet>
        <title>Bestelling | Vwz kompas</title>
      </Helmet>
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
            autoComplete="name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            color="black"
            error={!!nameError}
            helperText={nameError}
            sx={{ marginBottom: 4 }}
            autoComplete="name"
          />
          <CustomWeekPicker
            onDaySelect={(day) => {
              setDate(format(new Date(day), 'dd/MM/yyyy'));
              setDay(format(new Date(day), 'eeee'));
            }}
          />
          <Typography color="error">{dateError}</Typography>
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
