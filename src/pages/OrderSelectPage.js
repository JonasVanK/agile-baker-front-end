import React, { useEffect, useState } from 'react';
import {
  Box,
  CardActionArea,
  CardContent,
  CardMedia,
  CircularProgress,
  List,
  ListItem,
  Typography,
  Zoom,
} from '@mui/material';
import { styled } from '@mui/system';
import FetchWithToken from '../components/DataBaseConnection';
import { TransitionGroup } from 'react-transition-group';

let nextId = 0;

const OrderSelectContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
});

const ProductButtonContent = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
});

const OrderSelectPage = () => {
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const fetchProductsByDayOfWeek = async () => {
      try {
        // const today = new Date().toISOString().split('T')[0];
        const query = `
          query {
            getProductsByDayOfWeek(day_of_week: "monday") {
              id
              product_name
              price
              image
              day_of_week
            }
          }
        `;

        const data = await FetchWithToken(query);
        setProducts(data.getProductsByDayOfWeek);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }
    };

    fetchProductsByDayOfWeek();
  }, []);

  const handleAddButton = (product) => {
    const newList = [
      ...selectedProducts,
      {
        cart_id: nextId++,
        id: product.id,
        product_name: product.product_name,
        price: product.price,
        image: product.image,
        day_of_week: product.day_of_week,
      },
    ];
    newList.sort((a, b) => a.id - b.id);
    setSelectedProducts(newList);
  };

  const handleRemoveButton = (cart_id) => {
    setSelectedProducts(
      selectedProducts.filter((item) => item.cart_id !== cart_id)
    );
  };

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <OrderSelectContainer>
      <Typography variant="h1">Producten Selecteren</Typography>
      <Typography variant="h2">Beschikbare producten</Typography>
      {!error ? (
        <List
          sx={{
            display: 'flex',
          }}
        >
          {products.map((product) => (
            <ListItem key={product.id}>
              <CardActionArea onClick={() => handleAddButton(product)}>
                <CardMedia
                  component="img"
                  height="100"
                  image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY01o-6tSAkFdthiH6ZzRm_h5i7EH9bdCcew&s"
                  alt={product.product_name}
                />
                <CardContent>
                  <Typography variant="body1">
                    {product.product_name}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </ListItem>
          ))}
        </List>
      ) : (
        <Typography variant="body1" color="error">
          Er is een probleem met het laden van de producten. Probeer het later
          nog eens.
        </Typography>
      )}

      <List
        sx={{
          '&>*': {
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            width: '100%',
          },
        }}
      >
        <TransitionGroup>
          {selectedProducts.map((item) => (
            <Zoom in={item} key={item.cart_id}>
              <ListItem
                sx={{
                  width: 125,
                }}
              >
                <CardActionArea
                  onClick={() => handleRemoveButton(item.cart_id)}
                >
                  <CardMedia
                    component="img"
                    height="100"
                    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY01o-6tSAkFdthiH6ZzRm_h5i7EH9bdCcew&s"
                    alt={item.product_name}
                  />
                  <CardContent>
                    <Typography variant="body1">{item.product_name}</Typography>
                  </CardContent>
                </CardActionArea>
              </ListItem>
            </Zoom>
          ))}
        </TransitionGroup>
      </List>
    </OrderSelectContainer>
  );
};

export default OrderSelectPage;
