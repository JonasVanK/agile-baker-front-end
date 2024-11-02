import React from 'react';
import { Box, Typography, Button } from '@mui/material';

const AdminDashboard = () => {
  return (
    <Box>
      {/* Go Back Button */}
      <Button
        component="a"
        onClick={() => window.history.back()} // Go back to the previous page
        variant="outlined"
        color="secondary"
        sx={{ marginBottom: 2 }}
      >
        Go Back
      </Button>

      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>

      {/* Admin controls */}
      <Button
        component="a"
        href="/manage-products"
        variant="contained"
        color="primary"
      >
        Manage Products
      </Button>
      <Button
        component="a"
        href="/view-orders"
        variant="contained"
        color="primary"
        sx={{ marginLeft: 2 }}
      >
        View Orders
      </Button>
    </Box>
  );
};

export default AdminDashboard;
