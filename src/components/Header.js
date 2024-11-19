import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <AppBar position="static">
      <Toolbar
        sx={{
          flexDirection: { xs: 'column', sm: 'row' },
          py: { xs: 1, sm: 2 },
        }}
      >
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, textAlign: { xs: 'center', sm: 'left' } }}
        >
          Bakery Website
        </Typography>
        {user && (
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
            }}
          >
            {user === 'admin' && (
              <Button
                color="inherit"
                onClick={() => navigate('/admin-dashboard')}
                sx={{ my: { xs: 1, sm: 0 }, mx: { sm: 1 } }}
              >
                Admin Dashboard
              </Button>
            )}
            <Button
              color="inherit"
              onClick={handleLogoutClick}
              sx={{ my: { xs: 1, sm: 0 } }}
            >
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
