import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/system';
import CustomWeekPicker from '../components/WeekPicker';
import { format, parseISO, isBefore, startOfDay } from 'date-fns';
import { Helmet } from 'react-helmet';
import { enGB } from 'date-fns/locale';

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
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstNameError, setFirstNameError] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [date, setDate] = useState(null);
  const [dateError, setDateError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    let error = false;

    if (firstName === '') {
      setFirstNameError('Vul de voornaam van de klant in.');
      error = true;
    } else {
      setFirstNameError('');
    }

    if (lastName === '') {
      setLastNameError('Vul de achternaam van de klant in.');
      error = true;
    } else {
      setLastNameError('');
    }

    if (date === null) {
      setDateError('Duid een datum aan.');
      error = true;
    } else {
      const selectedDate = parseISO(date);
      const today = startOfDay(new Date());
      if (isBefore(selectedDate, today)) {
        setDateError('Je kunt geen bestelling plaatsen in het verleden.');
        error = true;
      } else {
        setDateError('');
      }
    }

    if (!error) {
      const isoDate = format(new Date(date), 'yyyy-MM-dd');
      const day = format(new Date(date), 'iiii', {
        locale: enGB,
      }).toLowerCase();
      localStorage.setItem('first_name', firstName);
      localStorage.setItem('last_name', lastName);
      localStorage.setItem('date', isoDate);
      localStorage.setItem('day', day);

      navigate('/bestelling/selecteer');
    }
  };

  return (
    <OrderStartContainer>
      <Helmet>
        <title>Bestelling | Vwz kompas</title>
      </Helmet>
      <Typography variant="h1">Bestelling maken</Typography>

      <FormContainer>
        <form onSubmit={handleSubmit}>
          <TextField
            id="first_name"
            label="Voornaam klant"
            autoComplete="first_name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            color="black"
            error={!!firstNameError}
            helperText={firstNameError}
            sx={{ marginBottom: 1 }}
          />
          <TextField
            id="last_name"
            label="Naam klant"
            autoComplete="last_name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            color="black"
            error={!!lastNameError}
            helperText={lastNameError}
            sx={{ marginBottom: 4 }}
          />
          <CustomWeekPicker
            onDaySelect={(day) => {
              setDate(format(new Date(day), 'yyyy-MM-dd'));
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
