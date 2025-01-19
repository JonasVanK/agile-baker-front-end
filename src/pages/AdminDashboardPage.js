// src/pages/AdminDashboardPage.js
import React, { useEffect, useState } from 'react';
import { Box, Typography, Stack, Divider, Button } from '@mui/material';
import { styled } from '@mui/system';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import BurgerMenu from '../components/BurgerMenu';

const DashboardContainer = styled(Box)(() => ({
  display: 'flex',
  maxWidth: '1200px',
  margin: '0 auto',
}));

const Content = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
}));

const ActionButton = styled(Button)(({ theme }) => ({
  width: '100%',
  maxWidth: 300,
  padding: theme.spacing(2),
  fontSize: theme.typography.h6.fontSize,
  backgroundColor: theme.palette.primary.main,
  margin: theme.spacing(1),
  borderRadius: '8px',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  textTransform: 'none',
  '&:hover': {
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.2)',
  },
}));

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(true);

  const handleNavigation = (path) => {
    navigate(path);
  };

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  useEffect(() => {
    setDrawerOpen(true);
  }, []);

  return (
    <DashboardContainer>
      <Helmet>
        <title>Admin Dashboard | Vzw Kompas</title>
      </Helmet>

      <BurgerMenu drawerOpen={drawerOpen} toggleDrawer={toggleDrawer} />

      <Content>
        <Typography variant="h1" align="center" gutterBottom>
          Admin Dashboard
        </Typography>
        <Box
          sx={{
            width: '100%',
            maxWidth: 450,
            backgroundColor: '#dcdcdc',
            borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
            padding: 4,
          }}
        >
          <Stack spacing={2} alignItems="center" sx={{ width: '100%' }}>
            <ActionButton
              variant="contained"
              color="primary"
              onClick={() => handleNavigation('/dashboard/gebruiker')}
            >
              Manage Users
            </ActionButton>
            <Divider flexItem />
            <ActionButton
              variant="contained"
              color="primary"
              onClick={() => handleNavigation('/dashboard/product')}
            >
              Manage Products
            </ActionButton>
            <Divider flexItem />
            <ActionButton
              variant="contained"
              color="primary"
              onClick={() => handleNavigation('/dashboard/site')}
            >
              Manage Sites
            </ActionButton>
            <Divider flexItem />
            <ActionButton
              variant="contained"
              color="primary"
              onClick={() => handleNavigation('/dashboard/boekhouding')}
            >
              Manage Accounting
            </ActionButton>
          </Stack>
        </Box>
      </Content>
    </DashboardContainer>
  );
};

export default AdminDashboardPage;
