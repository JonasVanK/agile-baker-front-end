import React, { useEffect, useState } from 'react';
import { Button, Box, List } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

const ProductChange = ({ Products, onSelect, selectedProduct }) => {
  const [selectedId, setSelectedId] = useState();
  const [products, setProducts] = useState();
  useEffect(() => {
    if (selectedProduct.id !== selectedId) {
      setSelectedId(null);
    }
    setProducts(Products);
  }, [selectedProduct, selectedId, Products]);
  const handleClick = (product) => {
    if (product) {
      setSelectedId(product.id);
    } else {
      setSelectedId(null);
    }
    onSelect(product);
  };
  return (
    <Box
      sx={{
        margin: 5,
        width: '100%',
        alignContent: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Box
        sx={{
          maxWidth: 950,
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          display: 'flex',
          padding: 1.5,
          backgroundColor: '#E9E9E9',
          alignContent: 'center',
          justifyContent: 'flex-end',
          width: '100%',
        }}
      >
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          onClick={() => handleClick()}
          sx={{ marginTop: 0, paddingTop: 1, paddingBottom: 1, maxWidth: 250 }}
          fullWidth
        >
          Product toevoegen
        </Button>
      </Box>
      <Box
        sx={{
          width: '100%',
          borderBottomLeftRadius: 10,
          borderBottomRightRadius: 10,
          backgroundColor: '#D9D9D9',
          paddingRight: 2,
          paddingLeft: 2,
          paddingTop: 1,
          paddingBottom: 1,
          maxWidth: 950,
        }}
      >
        <List
          sx={{
            width: '100%',
            alignItems: 'center',
            justifyContent: 'flex-start',
            gap: 3,
            display: 'flex',
            flexWrap: 'wrap',
            maxWidth: 920,
          }}
        >
          {products && (
            <>
              {products.map((product) => (
                <Button
                  key={product.id}
                  onClick={() => handleClick(product)}
                  sx={{
                    backgroundColor:
                      selectedId === product.id ? '#6200EE' : '#FAFAFA',
                    color: selectedId === product.id ? '#fff' : '#000',
                    width: product.product_name.length > 10 ? 290 : 133,
                    boxShadow: 4,
                    justifyContent: 'center',
                    gap: 1,
                  }}
                >
                  {product.product_name}
                  <EditOutlinedIcon
                    sx={{ color: selectedId === product.id ? '#fff' : '#000' }}
                  ></EditOutlinedIcon>
                </Button>
              ))}
            </>
          )}
        </List>
      </Box>
    </Box>
  );
};

export default ProductChange;
