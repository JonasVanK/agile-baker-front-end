import React, { useEffect, useState } from 'react';
import { Box, FormControl, MenuItem, Select, Typography } from '@mui/material';
import useFetchAllProducts from '../hooks/useFetchAllProducts';
import ProductChange from '../components/ProductChange';
import ChangeProductForm from '../components/ChangeProductForm';
import { numberToDayOfWeek } from '../utils/DayOfWeek';
import { FetchWithToken } from '../services/DataBaseConnection';
import { Helmet } from 'react-helmet';
import { Menu as MenuIcon } from '@mui/icons-material';
import BurgerMenu from '../components/BurgerMenu';
import FixedIconButton from '../components/FixedIconButton';

const DashboardProductPage = () => {
  const {
    selectedProducts,
    loading,
    error,
    setDayOfWeek,
    dayOfWeek,
    fetchProducts,
  } = useFetchAllProducts();
  const [selected, setSelected] = useState();
  const [isCreate, setIsCreate] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => {
    const productReplace = {
      id: null,
      product_name: '',
      image: '',
      price: 0,
      day_of_week: 1,
    };
    setIsCreate(true);
    setSelected(productReplace);
  }, []);
  const handleSelectItem = (product) => {
    if (product) {
      setSelected(product);
      setIsCreate(false);
    } else {
      const product = {
        id: null,
        product_name: '',
        image: '',
        price: 0,
        day_of_week: 1,
      };
      setIsCreate(true);
      setSelected(product);
    }
  };

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === 'keydown' &&
      (event.key === 'Tab' || event.key === 'Shift')
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const handleCreate = async (product) => {
    if (isCreate) {
      const query = `mutation { createProduct(product: { product_name: "${product.product_name}", price: 3.5, image: "${product.image}", day_of_week: "${numberToDayOfWeek(product.day_of_week)}" }) { id product_name price image day_of_week } }`;
      try {
        await FetchWithToken(query);
        fetchProducts();
        const productReplace = {
          id: null,
          product_name: '',
          image: '',
          price: 0,
          day_of_week: 1,
        };
        setIsCreate(true);
        setSelected(productReplace);
      } catch {
        console.log('error');
      }
    } else {
      const query = `mutation { updateProduct(product: { id: ${selected.id}, product_name: "${product.product_name}", price: ${product.price}, image: "${product.image}", day_of_week: "${numberToDayOfWeek(product.day_of_week)}" }) { id product_name price image day_of_week } }`;
      try {
        await FetchWithToken(query);
        fetchProducts();
        const productReplace = {
          id: null,
          product_name: '',
          image: '',
          price: 0,
          day_of_week: 1,
        };
        setIsCreate(true);
        setSelected(productReplace);
      } catch {
        console.log('error');
      }
    }
  };
  const handleDelete = async () => {
    const query = `mutation { deleteProduct(id: ${selected.id}) { id } }`;
    try {
      await FetchWithToken(query);
      fetchProducts();
      const productReplace = {
        id: null,
        product_name: '',
        image: '',
        price: 0,
        day_of_week: 1,
      };
      setIsCreate(true);
      setSelected(productReplace);
    } catch (e) {
      console.log(e);
    }
  };
  if (loading) {
    return (
      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Typography variant="h5">Loading...</Typography>
      </Box>
    );
  }
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      mx={{
        flexDirection: 'column',
      }}
    >
      {!error ? (
        <>
          <Helmet>
            <title>Dashboard - Producten</title>
          </Helmet>
          <FixedIconButton onClick={toggleDrawer(true)}>
            <MenuIcon />
          </FixedIconButton>
          <BurgerMenu drawerOpen={drawerOpen} toggleDrawer={toggleDrawer} />;
          <FormControl
            sx={{
              marginTop: 5,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Typography>Alle producten voor</Typography>
            <Select
              sx={{ width: '100%', maxWidth: 300 }}
              value={dayOfWeek}
              onChange={(e) => setDayOfWeek(e.target.value)}
            >
              <MenuItem value={1}>Maandag</MenuItem>
              <MenuItem value={2}>Dinsdag</MenuItem>
              <MenuItem value={3}>Woensdag</MenuItem>
              <MenuItem value={4}>Donderdag</MenuItem>
              <MenuItem value={5}>Vrijdag</MenuItem>
              <MenuItem value={6}>Zaterdag</MenuItem>
              <MenuItem value={0}>Zondag</MenuItem>
            </Select>
          </FormControl>
          <ProductChange
            Products={selectedProducts}
            onSelect={(e) => handleSelectItem(e)}
            selectedProduct={selected}
          />
          <ChangeProductForm
            onDelete={(e) => handleDelete(e)}
            onCreate={(e) => handleCreate(e)}
            product={selected}
            isCreateValue={isCreate}
          ></ChangeProductForm>
        </>
      ) : (
        <Typography variant="body1" color="error">
          Er is een probleem met het laden van de producten. Probeer het later
          nog eens.
        </Typography>
      )}
    </Box>
  );
};

export default DashboardProductPage;
