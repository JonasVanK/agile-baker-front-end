// src/pages/AdminDashboardPage.js
import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Helmet } from 'react-helmet';

const AdminDashboardPage = () => {
  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Helmet>
        <title>Dashboard | Vzw kompas</title>
      </Helmet>
      <Button
        component="a"
        onClick={() => window.history.back()}
        variant="outlined"
        color="secondary"
        sx={{ mb: 2 }}
      >
        Go Back
      </Button>

      <Typography variant="h1" gutterBottom>
        Admin Dashboard
      </Typography>

      <Button
        component="a"
        href="/manage-products"
        variant="contained"
        color="primary"
        sx={{ mr: 2 }}
      >
        Manage Products
      </Button>
      <Button
        component="a"
        href="/view-orders"
        variant="contained"
        color="primary"
      >
        View Orders
      </Button>
    </Box>
  );
};

export default AdminDashboardPage;
