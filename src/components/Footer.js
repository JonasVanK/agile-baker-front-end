import React from 'react';
import { Typography, Link, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  return (
    <Box
      // Converted to use sx instead of style
      sx={{
        backgroundColor: '#f5f5f5',
        color: '#000',
        textAlign: 'center',
        padding: '1rem',
        marginTop: '2rem',
      }}
    >
      {/* Accessible Text */}
      <Typography variant="body2" component="p">
        © 2024 Bakery - All Rights Reserved
      </Typography>

      {/* High-Contrast Accessible Link */}
      <Typography variant="body2" component="p" sx={{ mt: 1 }}>
        <Link
          component={RouterLink}
          to="/toegankelijkheidsverklaring"
          underline="always"
          color="secondary"
          aria-label="Toegankelijkheidsverklaring - Accessibility Statement"
        >
          Toegankelijkheidsverklaring
        </Link>
      </Typography>
    </Box>
  );
};

export default Footer;
