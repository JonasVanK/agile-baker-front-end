import React from 'react';
import {
  List,
  ListItem,
  ListItemText,
  Typography,
  Button,
} from '@mui/material';

const Cart = ({ cartItems }) => {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <Typography variant="h6">Your Cart</Typography>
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
      <Typography variant="h6">Total: ${totalPrice.toFixed(2)}</Typography>
      <Button
        component="a"
        href="/checkout"
        variant="contained"
        color="primary"
        fullWidth
      >
        Proceed to Checkout
      </Button>
    </div>
  );
};

export default Cart;
