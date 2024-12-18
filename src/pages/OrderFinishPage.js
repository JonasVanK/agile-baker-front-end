import React, { useEffect, useState } from 'react';
import { Typography } from '@mui/material';
// import { useNavigate } from 'react-router-dom';

const OrderFinishPage = () => {
  // const navigate = useNavigate();
  const orderDate = localStorage.getItem('date');
  const products = Object.values(JSON.parse(localStorage.getItem('products')));
  const totalPrice = products.reduce(
    (total, product) => total + product.price * product.count,
    0
  );
  const firstName = localStorage.getItem('first_name');
  const lastName = localStorage.getItem('last_name');
  const epmloyeeId = JSON.parse(localStorage.getItem('selectedCashier')).id;
  const simplifiedProducts = products.map((item) => ({
    id: item.id,
    count: item.count,
  }));

  console.log(products);

  // const price = Object.values(products).reduce((total, product) => {
  //   return total + product.price * product.count;
  // }, 0);
  // const price = products.map((product) => {
  //   console.log(product);
  //   return 2;
  // });

  // useEffect(() => {
  //   setProducts(JSON.parse(localStorage.getItem('products')).data);
  //
  //   // console.log(products);
  // }, []);

  return <Typography>Testje</Typography>;
};

export default OrderFinishPage;
