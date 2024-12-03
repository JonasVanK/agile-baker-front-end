import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/system';
import CustomWeekPicker from '../components/WeekPicker';
import { format, parseISO, isBefore, startOfDay } from 'date-fns';
import { Helmet } from 'react-helmet';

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
  const [dateError, setDateError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    let error = false;

    // Validate name
    if (name === '') {
      setNameError('Vul de naam van de klant in.');
      error = true;
    } else {
      setNameError('');
    }

    // Validate date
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
      // Save name and date in localStorage
      const isoDate = format(new Date(date), 'yyyy-MM-dd');
      localStorage.setItem('name', name);
      localStorage.setItem('date', isoDate);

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
          />
          <CustomWeekPicker
            onDaySelect={(day) => {
              setDate(format(new Date(day), 'yyyy-MM-dd')); // Store ISO date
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
