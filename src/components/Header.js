import React from 'react';
import { AppBar, Toolbar, Button, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';

const SkipLink = styled(Link)(({ theme }) => ({
  position: 'absolute',
  top: '-40px',
  left: '10px',
  backgroundColor: theme.palette.background.paper, // Use theme for background color
  color: theme.palette.primary.main, // Use theme for primary color
  padding: '8px 12px',
  zIndex: 1000,
  border: '2px solid transparent',
  borderRadius: '4px',
  transition: 'top 0.3s, border-color 0.3s',
  '&:focus': {
    top: '10px',
    borderColor: theme.palette.primary.main, // Use theme for focused border
    outline: 'none',
  },
}));

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav aria-label="Main Navigation">
      {/* Skip link for accessibility */}
      <SkipLink href="#main-content" role="button">
        Skip to main content
      </SkipLink>

      <AppBar position="static" sx={{ ariaLabel: 'Header navigation bar' }}>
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
              tabIndex="0"
              role="link"
              aria-label="Go to home page"
              sx={{
                height: { xs: 40, sm: 50 }, // Adjusts logo height for responsiveness
                width: 'auto',
                cursor: 'pointer',
                textAlign: { xs: 'center', sm: 'left' },
                mb: { xs: 1, sm: 0 },
              }}
              onClick={() => navigate('/')} // Navigate to home on click
              onKeyPress={(e) => {
                if (e.key === 'Enter') navigate('/');
              }}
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
                  aria-label="Go to Admin Dashboard"
                >
                  Admin Dashboard
                </Button>
              )}
              <Button
                color="inherit"
                onClick={handleLogoutClick}
                sx={{ my: { xs: 1, sm: 0 } }}
                aria-label="Logout"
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
