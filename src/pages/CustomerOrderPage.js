import React, { useState } from 'react';
import { Grid, Typography } from '@mui/material';
import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';

// Example products
const products = [
    { id: 1, name: 'Sourdough Bread', price: 5.99, image: '/images/sourdough.jpg' },
    { id: 2, name: 'Baguette', price: 3.49, image: '/images/baguette.jpg' },
    { id: 3, name: 'Whole Wheat Bread', price: 4.99, image: '/images/wholewheat.jpg' },
];

const CustomerOrderPage = () => {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    return (
        <Grid container spacing={3}>
            <Grid item xs={8}>
                <Typography variant="h4" gutterBottom>
                    Welcome to Our Bakery
                </Typography>
                <Grid container spacing={2}>
                    {products.map((product) => (
                        <Grid item xs={12} sm={6} md={4} key={product.id}>
                            <ProductCard product={product} addToCart={addToCart} />
                        </Grid>
                    ))}
                </Grid>
            </Grid>
            <Grid item xs={4}>
                <Cart cartItems={cart} />
            </Grid>
        </Grid>
    );
};

export default CustomerOrderPage;
