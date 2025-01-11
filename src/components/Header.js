import React from 'react';
import { AppBar, Toolbar, Button, Box, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';

const SkipLink = styled(Link)(({ theme }) => ({
  position: 'absolute',
  top: '-40px',
  left: '10px',
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.primary.main,
  padding: '8px 12px',
  zIndex: 1000,
  border: '2px solid transparent',
  borderRadius: '4px',
  transition: 'top 0.3s, border-color 0.3s',
  '&:focus': {
    top: '10px',
    borderColor: theme.palette.primary.main,
    outline: 'none',
  },
}));

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  const handlePanicButtonClick = () => {
    // Retrieve the refreshToken from localStorage
    const accessToken = localStorage.getItem('accessToken');

    // Clear localStorage
    localStorage.clear();

    // Add the refreshToken back to localStorage
    if (accessToken) {
      localStorage.setItem('accessToken', accessToken);
    }

    // Redirect to the landing page
    navigate('/');
  };

  return (
    <nav aria-label="Main Navigation">
      <SkipLink href="#main-content" role="button">
        Skip to main content
      </SkipLink>

      <AppBar position="static" sx={{ ariaLabel: 'Header navigation bar' }}>
        <Toolbar
          sx={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            py: { xs: 1, sm: 2 },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box
              component="img"
              src="/images/Logo-main.png"
              alt="Bakery Logo"
              tabIndex="0"
              role="link"
              aria-label="Go to home page"
              sx={{
                height: { xs: 40, sm: 50 },
                width: 'auto',
                cursor: 'pointer',
                textAlign: { xs: 'center', sm: 'left' },
                mb: { xs: 1, sm: 0 },
              }}
              onClick={() => navigate('/')}
              onKeyPress={(e) => {
                if (e.key === 'Enter') navigate('/');
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', flexGrow: 1 }}>
            <Button
              color="error"
              variant="contained"
              onClick={handlePanicButtonClick}
              aria-label="Panic Button"
            >
              PANIEK
            </Button>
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
