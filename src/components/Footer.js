import React from 'react';
import { Typography, Box, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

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
      <Typography variant="body2" sx={{ mt: 1 }}>
        <Link
          component={RouterLink} // Use React Router link
          to="/toegankelijkheidsverklaring"
          underline="always" // Underlined to indicate it’s clickable
          color="inherit"
        >
          Toegankelijkheidsverklaring
        </Link>
      </Typography>
    </Box>
  );
};

export default Footer;
