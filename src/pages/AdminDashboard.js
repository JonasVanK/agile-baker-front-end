import React from 'react';
import { Box, Typography, Button } from '@mui/material';

const AdminDashboard = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      {/* Add more admin controls here */}
        <Button component="a" href="/manage-products" variant="contained" color="primary">
            Manage Products
        </Button>
        <Button component="a" href="/view-orders" variant="contained" color="primary" sx={{ marginLeft: 2 }}>
            View Orders
        </Button>
    </Box>
  );
};

export default AdminDashboard;
