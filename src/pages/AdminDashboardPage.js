// src/pages/AdminDashboardPage.js
import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { styled } from '@mui/system';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';

const DashboardContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2, 3),
}));

const AdminDashboardPage = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    try {
      navigate(path);
    } catch (err) {
      console.error(`Navigation to ${path} failed:`, err);
    }
  };

  return (
    <DashboardContainer>
      <Helmet>
        <title>Dashboard | Vzw Kompas</title>
      </Helmet>
      <Button
        onClick={() => handleNavigation(-1)}
        variant="outlined"
        color="secondary"
        sx={{ mb: 2 }}
        aria-label="Go back to the previous page"
      >
        Go Back
      </Button>

      <Typography
        variant="h1"
        gutterBottom
        sx={{
          mb: 4,
          fontSize: { xs: '2rem', sm: '3rem' }, // Responsive typography
        }}
      >
        Admin Dashboard
      </Typography>

      <Stack direction="row" spacing={2}>
        <Button
          onClick={() => handleNavigation('/manage-products')}
          variant="contained"
          color="primary"
          aria-label="Navigate to Manage Products"
        >
          Manage Products
        </Button>
        <Button
          onClick={() => handleNavigation('/view-orders')}
          variant="contained"
          color="primary"
          aria-label="Navigate to View Orders"
        >
          View Orders
        </Button>
      </Stack>
    </DashboardContainer>
  );
};

export default AdminDashboardPage;
