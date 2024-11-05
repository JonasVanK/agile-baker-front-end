import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    // Simulate a fake logout request
    console.log('Logging out...');

    // Call the parent component's onLogout to clear user session
    onLogout();

    // Redirect to the login page
    navigate('/');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Bakery Website
        </Typography>
        {user && (
          <>
            {user === 'admin' && (
              <Button
                color="inherit"
                component="a"
                onClick={() => navigate('/admin-dashboard')}
              >
                Admin Dashboard
              </Button>
            )}
            <Button color="inherit" component="a" onClick={handleLogoutClick}>
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
