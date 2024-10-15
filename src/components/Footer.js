import React from 'react';
import { Typography, Box } from '@mui/material';

const Footer = () => {
    return (
        <Box
            sx={{
                backgroundColor: 'primary.main',
                color: 'white',
                textAlign: 'center',
                py: 2,
                mt: 5,
            }}
        >
            <Typography variant="body2">
                © 2024 Bakery - All Rights Reserved
            </Typography>
        </Box>
    );
};

export default Footer;
