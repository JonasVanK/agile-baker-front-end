import { Button, Container, TextField, Typography } from '@mui/material';

export default function PaymentPage() {
    const handlePayment = () => {
        // Implement payment gateway logic (Stripe, PayPal)
        alert('Payment submitted!');
    };

    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Payment Information
            </Typography>
            <TextField label="Card Number" fullWidth margin="normal" />
            <TextField label="Expiry Date" fullWidth margin="normal" />
            <TextField label="CVV" fullWidth margin="normal" />
            <Button variant="contained" color="primary" onClick={handlePayment} style={{ marginTop: '20px' }}>
                Pay Now
            </Button>
        </Container>
    );
}
