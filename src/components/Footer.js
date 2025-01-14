import React from 'react';
import { Typography, Link, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#f5f5f5',
        color: '#000',
        textAlign: 'center',
        padding: '1rem',
        marginTop: '2rem',
      }}
    >
      <Typography variant="body2" component="p">
        ©<b> Vzw Kompas </b>
      </Typography>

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
