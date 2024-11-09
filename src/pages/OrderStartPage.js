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

  const [name, setName] = React.useState('');
  const [date, setDate] = React.useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('#');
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
          />
          <Button
            type="submit"
            variant="contained"
            sx={{ marginTop: 2, backgroundColor: '#673AB7', color: 'white' }}
            fullWidth
          >
            Klaar
          </Button>
        </form>
      </FormContainer>
      <Button
        variant="contained"
        sx={{ marginTop: '10%', backgroundColor: '#673AB7', color: 'white' }}
      >
        Terug
      </Button>
    </OrderStartContainer>
  );
};

export default OrderStartPage;
