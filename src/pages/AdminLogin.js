import { Button, Container, TextField, Typography } from '@mui/material';

export default function AdminLogin() {
    const handleLogin = () => {
        // Simulate successful admin login (could be a real auth mechanism later)
        window.location.href = '/admin/dashboard';
    };

    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Admin Login
            </Typography>
            <TextField label="Username" fullWidth margin="normal" />
            <TextField label="Password" type="password" fullWidth margin="normal" />
            <Button variant="contained" color="primary" onClick={handleLogin} style={{ marginTop: '20px' }}>
                Login
            </Button>
        </Container>
    );
}
