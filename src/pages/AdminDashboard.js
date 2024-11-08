import React from 'react';
import { Box, Typography, Button } from '@mui/material';

const AdminDashboard = () => {
  return (
    <Box sx={{ padding: { xs: 2, sm: 3, md: 4 } }}>
      {/* Go Back Button */}
      <Button
        component="a"
        onClick={() => window.history.back()}
        variant="outlined"
        color="secondary"
        sx={{
          marginBottom: 2,
          width: { xs: '100%', sm: 'auto' },
          fontSize: { xs: '0.875rem', sm: '1rem' },
        }}
      >
        Go Back
      </Button>

      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontSize: { xs: '1.5rem', sm: '2rem' } }}
      >
        Admin Dashboard
      </Typography>

      {/* Admin controls */}
      <Button
        component="a"
        href="/manage-products"
        variant="contained"
        color="primary"
        sx={{
          mt: 1,
          mr: { xs: 0, sm: 2 },
          width: { xs: '100%', sm: 'auto' },
          fontSize: { xs: '0.875rem', sm: '1rem' },
        }}
      >
        Manage Products
      </Button>
      <Button
        component="a"
        href="/view-orders"
        variant="contained"
        color="primary"
        sx={{
          mt: 1,
          width: { xs: '100%', sm: 'auto' },
          fontSize: { xs: '0.875rem', sm: '1rem' },
        }}
      >
        View Orders
      </Button>
    </Box>
  );
};

export default AdminDashboard;
