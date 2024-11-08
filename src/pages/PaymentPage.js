import React from 'react';
import { Button, Container, TextField, Typography } from '@mui/material';

export default function PaymentPage() {
  // const handlePayment = () => {
  //   // Implement payment gateway logic (Stripe, PayPal)
  //   alert('Payment submitted!');
  // };

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Payment Information
      </Typography>
      <TextField label="Card Number" fullWidth margin="normal" />
      <TextField label="Expiry Date" fullWidth margin="normal" />
      <TextField label="CVV" fullWidth margin="normal" />
      <Button
        component="a"
        href="/checkout"
        variant="contained"
        color="primary"
        style={{ marginTop: '20px' }}
      >
        Pay Now
      </Button>
    </Container>
  );
}
