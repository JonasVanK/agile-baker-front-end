import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';
import { styled } from '@mui/system';

const OrderSelectContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
});

// const getProductsOfSelectedDay = async () => {
// fetch(`${process.env.REACT_APP_API_URL}/graphql`, {
//   method: 'POST',
//   headers: {
//     'Content-Type': 'application/json',
//     Accept: 'application/json',
//     Authorization:
//       'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwiZmlyc3ROYW1lIjoiSm9obiIsImxhc3ROYW1lIjoiRG9lIiwiaXNBZG1pbiI6dHJ1ZSwiYWN0aXZlIjp0cnVlLCJpbWFnZSI6ImVtcGxveWVlMS5wbmciLCJpYXQiOjE3MzIwNTg4ODAsImV4cCI6MTczMjA1OTc4MH0.UJSCR64pgvY7HcQ_6_eLnes32q8MAp5GR3u6FT9zogY',
//   },
//   body: JSON.stringify({
//     query:
//       '{ getProductsByDayOfWeek(day_of_week: "monday") { id product_name price image day_of_week } }',
//   }),
// })
// .then((r) => r.json())
// .then((data) => {
//   return data.data.getProductsByDayOfWeek;
// });
// };

const OrderSelectPage = () => {
  const [products, setProducts] = useState([]);
  // const navigate = useNavigate();
  // const day = localStorage.getItem('day');
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch('/Products.json');
  //       const jsonData = await response.json();
  //       console.log(jsonData); // logs the data to the console
  //       setProducts(jsonData);
  //     } catch (error) {
  //       console.log(error, 'error'); // logs the error message to the console
  //     }
  //   };
  //   fetchData();
  // }, []);
  return (
    <OrderSelectContainer>
      <Typography
        variant="h1"
        sx={{ fontSize: 50, marginBottom: 4, marginTop: 4 }}
      >
        Bestelling Selecteren
      </Typography>
      <Box>
        {products.map((product) => (
          <Button
            key={product.id}
            vatiant="contained"
            color="secondary"
            onClick={console.log('test')}
          >
            Fetch
          </Button>
        ))}
      </Box>
    </OrderSelectContainer>
  );
};

export default OrderSelectPage;
