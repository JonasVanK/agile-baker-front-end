import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import { styled } from '@mui/system';
import FetchWithToken from '../components/DataBaseConnection';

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

  return (
    <OrderSelectContainer>
      <Typography
        variant="h1"
        sx={{ fontSize: 50, marginBottom: 4, marginTop: 4 }}
      >
        Bestelling Selecteren
      </Typography>
      <Typography variant="h2">Beschikbare producten</Typography>
      <Box>
        {products.map((product) => (
          <Button
            key={product.id}
            vatiant="contained"
            color="secondary"
            onClick={() => handleAddButton(product)}
          >
            <ProductButtonContent>
              <Typography variant="body1">{product.product_name}</Typography>
              <img src={product.image} alt={product.product_name} />
            </ProductButtonContent>
          </Button>
        ))}
      </Box>
      <Box>
        {selectedProducts.map((item) => (
          <Button
            key={item.cart_id}
            vatiant="contained"
            color="secondary"
            onClick={() => handleRemoveButton(item.cart_id)}
          >
            <ProductButtonContent>
              <Typography variant="body1">{item.product_name}</Typography>
              <img src={item.image} alt={item.product_name} />
            </ProductButtonContent>
          </Button>
        ))}
      </Box>
    </OrderSelectContainer>
  );
};

export default OrderSelectPage;
