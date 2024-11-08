import React from 'react';
import {
  List,
  ListItem,
  ListItemText,
  Typography,
  Button,
  Box,
} from '@mui/material';

const Cart = ({ cartItems }) => {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <Box sx={{ padding: { xs: 2, sm: 3, md: 4 } }}>
      <Typography variant="h6" gutterBottom>
        Your Cart
      </Typography>
      <List>
        {cartItems.map((item, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={item.name}
              secondary={`$${item.price.toFixed(2)}`}
            />
          </ListItem>
        ))}
      </List>
      <Typography variant="h6" gutterBottom>
        Total: ${totalPrice.toFixed(2)}
      </Typography>
      <Button
        component="a"
        href="/checkout"
        variant="contained"
        color="primary"
        fullWidth
        sx={{
          mt: 2,
          width: { xs: '100%', sm: '80%', md: '60%' },
        }}
      >
        Proceed to Checkout
      </Button>
    </Box>
  );
};

export default Cart;
