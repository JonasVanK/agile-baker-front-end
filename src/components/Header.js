import React from 'react';
import { AppBar, Toolbar, Button, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav>
      {/* Skip link for accessibility */}
      <Link
        href="#main-content"
        sx={{
          position: 'absolute',
          top: '-40px',
          left: '10px',
          backgroundColor: 'white',
          color: '#6200ee',
          padding: '8px 12px',
          zIndex: 1000,
          border: '2px solid transparent', // Default border to avoid layout shifts
          borderRadius: '4px',
          transition: 'top 0.3s, border-color 0.3s',
          '&:focus': {
            top: '10px', // Bring into view when focused
            borderColor: '#6200ee', // Highlight border
            outline: 'none', // Remove default browser outline
          },
        }}
      >
        Skip to main content
      </Link>

      <AppBar position="static">
        <Toolbar
          sx={{
            flexDirection: { xs: 'column', sm: 'row' },
            py: { xs: 1, sm: 2 },
          }}
        >
          {/* Wrapper Box to push buttons to the right */}
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Box
              component="img"
              src="/images/Logo-main.png"
              alt="Bakery Logo"
              sx={{
                height: { xs: 40, sm: 50 }, // Adjusts logo height for responsiveness
                width: 'auto',
                cursor: 'pointer',
                textAlign: { xs: 'center', sm: 'left' },
                mb: { xs: 1, sm: 0 },
              }}
              onClick={() => navigate('/')} // Navigate to home on click
            />
          </Box>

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
    </nav>
  );
};

export default Header;
