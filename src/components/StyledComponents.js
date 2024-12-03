import { Box, Paper } from '@mui/material';
import { styled } from '@mui/system';

// Styled Container for pages
export const PickUpContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.default,
}));

// Styled Card for orders
export const OrderCard = styled(Paper)(({ theme }) => ({
  width: '100%',
  maxWidth: '600px',
  padding: theme.spacing(2),
  marginBottom: theme.spacing(2),
  display: 'flex',
  flexDirection: 'column',
}));

// Visually Hidden Style for Accessibility
export const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
};
