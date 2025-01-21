import React from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  People,
  Store,
  Web,
  AccountBalance,
  Close as CloseIcon,
  Home as HomeIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { styled } from '@mui/system';

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    top: theme.spacing(11),
    backgroundColor: theme.palette.background.default,
  },
}));

const StyledListItem = styled(ListItem)(({ theme, selected }) => ({
  fontSize: '1.2rem',
  color: selected ? theme.palette.primary.main : theme.palette.text.primary,
  backgroundColor: selected
    ? theme.palette.secondary.main
    : theme.palette.primary.main,
  '&:hover': {
    backgroundColor: theme.palette.secondaryHover.main,
    color: theme.palette.primary.main,
  },
}));

const BurgerMenu = ({ drawerOpen, toggleDrawer }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { text: 'Manage Users', icon: <People />, path: '/dashboard/gebruiker' },
    { text: 'Manage Products', icon: <Store />, path: '/dashboard/product' },
    { text: 'Manage Sites', icon: <Web />, path: '/dashboard/site' },
    {
      text: 'Manage Accounting',
      icon: <AccountBalance />,
      path: '/dashboard/boekhouding',
    },
  ];

  return (
    <StyledDrawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
      <Box
        sx={{ width: 250 }}
        role="presentation"
        onClick={toggleDrawer(false)}
        onKeyDown={toggleDrawer(false)}
      >
        <IconButton
          onClick={toggleDrawer(!drawerOpen)}
          sx={{
            ml: 3,
            mt: 3,
            mb: 3,
            backgroundColor: 'grey',
            color: 'white',
            '&:hover': {
              backgroundColor: 'darkgrey',
              color: 'black',
            },
          }}
        >
          {drawerOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
        <List>
          {menuItems.map((item) => (
            <StyledListItem
              button="true"
              key={item.text}
              onClick={() => navigate(item.path)}
              selected={location.pathname === item.path}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </StyledListItem>
          ))}
          <Divider sx={{ my: 2 }} />
          <StyledListItem
            button="true"
            onClick={() => navigate('/')}
            sx={{ mt: 2 }}
          >
            <ListItemIcon>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="Back to Homepage" />
          </StyledListItem>
        </List>
      </Box>
    </StyledDrawer>
  );
};

export default BurgerMenu;
