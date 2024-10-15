import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';

const Header = () => {
    return (
        <AppBar position="static" color="primary">
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                    Bakery Website
                </Typography>
                <Button color="inherit">Admin Login</Button>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
