import React from 'react';
import { Typography, Box } from '@mui/material';

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#f5f5f5',
        color: 'black',
        textAlign: 'center',
        py: { xs: 2, sm: 3 },
        mt: { xs: 3, sm: 5 },
      }}
    >
      <Typography variant="body2">
        © 2024 Bakery - All Rights Reserved
      </Typography>
    </Box>
  );
};

export default Footer;
