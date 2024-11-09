import React from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/system';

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
  const [date, setDate] = React.useState(null);
  const [dateError, setDateError] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(false);
    if (name === '') {
      setNameError('Vul de naam van de klant in.');
      setError(true);
    } else {
      setNameError('');
    }

    if (!error) {
      navigate('#');
    }
  };

  return (
    <OrderStartContainer>
      <Typography
        variant="h1"
        sx={{ fontSize: 50, marginBottom: 10, marginTop: 0 }}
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
          />
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            sx={{ marginTop: 2 }}
            fullWidth
          >
            Klaar
          </Button>
        </form>
      </FormContainer>
      <Button
        variant="contained"
        color="secondary"
        sx={{ marginTop: '10%' }}
        onClick={() => navigate('/landing')}
      >
        Terug
      </Button>
    </OrderStartContainer>
  );
};

export default OrderStartPage;
