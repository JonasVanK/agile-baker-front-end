import React from 'react';
import { AppBar, Toolbar, Button, Box, Link } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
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
  const location = useLocation();
  const isLoginPage = location.pathname === '/';

  const handleLogoutClick = () => {
    onLogout();
    navigate('/');
  };

  const handlePanicButtonClick = () => {
    const accessToken = localStorage.getItem('accessToken');

    localStorage.clear();

    if (accessToken) {
      localStorage.setItem('accessToken', accessToken);
    }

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
              onKeyDown={(e) => {
                if (e.key === 'Enter') navigate('/');
              }}
            />
          </Box>

          {!isLoginPage && (
            <Box
              sx={{ display: 'flex', justifyContent: 'center', flexGrow: 1 }}
            >
              <Button
                color="error"
                style={{ fontSize: '1.2rem', padding: '10px 20px' }}
                variant="contained"
                onClick={handlePanicButtonClick}
                aria-label="Panic Button"
              >
                PANIEK
              </Button>
            </Box>
          )}

          {user && (
            <Box
              sx={{
                my: { xs: 1, sm: 0 },
                mx: { sm: 1 },
                visibility: user === 'admin' ? 'visible' : 'hidden',
              }}
              aria-label="Go to Admin Dashboard"
            >
              <Button
                color="inherit"
                onClick={() => navigate('/dashboard/gebruiker')}
                sx={{
                  my: { xs: 1, sm: 0 },
                  mx: { sm: 1 },
                  visibility: user === 'admin' ? 'visible' : 'hidden',
                }}
                aria-label="Go to Admin Dashboard"
              >
                Admin Dashboard
              </Button>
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
