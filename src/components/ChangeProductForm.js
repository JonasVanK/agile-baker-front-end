import React, { useEffect, useState } from 'react';
import {
  Typography,
  Button,
  TextField,
  FormControl,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { Box, styled } from '@mui/system';
import { BREAD_IMAGES, BREAD_IMAGES_LABEL } from '../utils/List';
import {
  validateDayOfWeek,
  validateImage,
  validatePrice,
  validateProduct,
  validateProductName,
} from '../utils/ValidateProduct';

const FormContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  maxWidth: '400px',
  padding: '20px',
});

const ChangeProductForm = ({ product, isCreateValue, onCreate, onDelete }) => {
  const [productName, setProductName] = useState('');
  const [productNameError, setProductNameError] = useState('');
  const [isCreate, setIsCreate] = useState(true);
  const [price, setPrice] = useState(0);
  const [priceError, setPriceError] = useState('');
  const [image, setImage] = useState('');
  const [imageError, setImageError] = useState('');
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [dayOfWeekError, setDayOfWeekError] = useState('');

  useEffect(() => {
    setPrice(product.price);
    setProductName(product.product_name);
    setDayOfWeek(product.day_of_week);
    setDayOfWeekError('');
    setImageError('');
    setPriceError('');
    setProductNameError('');
    if (BREAD_IMAGES.includes(product.image)) {
      setImage(product.image);
    } else {
      setImage(BREAD_IMAGES[0]);
    }
  }, [product]);

  useEffect(() => {
    setIsCreate(isCreateValue);
  }, [isCreateValue]);

  const handleChange = () => {
    const errors = validateProduct({
      product_name: productName,
      day_of_week: dayOfWeek,
      price: price,
      image: image,
    });
    handleChangeProductName(productName);
    handleChangePrice(price);
    handleChangeDayOfWeek(dayOfWeek);
    handleChangeImage(image);
    if (errors.length === 0) {
      onCreate({
        product_name: productName,
        day_of_week: dayOfWeek,
        price: price,
        image: image,
      });
    }
  };

  const handleChangeProductName = (productName) => {
    const error = validateProductName(productName);
    setProductNameError(error);
    setProductName(productName);
  };

  const handleChangePrice = (price) => {
    const error = validatePrice(price);
    setPriceError(error);
    setPrice(price);
  };

  const handleChangeImage = (image) => {
    const error = validateImage(image);
    setImageError(error);
    setImage(image);
  };

  const handleChangeDayOfWeek = (dayOfWeek) => {
    const error = validateDayOfWeek(image);
    setDayOfWeekError(error);
    setDayOfWeek(dayOfWeek);
  };

  return (
    <FormContainer
      sx={{
        width: '100%',
        maxWidth: 600,
        gap: 5,
        backgroundColor: '#F4F4F4',
        boxShadow: 'inset 0 0 3px rgba(0, 0, 0, 0.5)',
        borderRadius: 5,
        padding: 3,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 5,
          width: '100%',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ width: '100%' }}>
          <Typography sx={{ fontWeight: 'bold' }}>Product naam</Typography>
          <TextField
            variant="outlined"
            fullWidth
            margin="normal"
            value={productName}
            onChange={(e) => handleChangeProductName(e.target.value)}
            color="secondary"
            error={productNameError}
          />
          <FormHelperText error={true}>{productNameError}</FormHelperText>
        </Box>
        <Box sx={{ width: '100%' }}>
          <Typography sx={{ fontWeight: 'bold' }}>Prijs</Typography>
          <TextField
            variant="outlined"
            fullWidth
            margin="normal"
            value={price}
            onChange={(e) => handleChangePrice(e.target.value)}
            color="secondary"
            InputProps={{
              startAdornment: <span>€</span>,
            }}
            error={priceError}
          />
          <FormHelperText error={true}>{priceError}</FormHelperText>
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          gap: 5,
          width: '100%',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ width: '100%' }}>
          <FormControl fullWidth>
            <Typography sx={{ fontWeight: 'bold' }}>Kies icoon</Typography>
            <Select
              fullWidth
              value={image}
              onChange={(e) => handleChangeImage(e.target.value)}
              error={imageError}
            >
              {BREAD_IMAGES.map((icon, index) => {
                return (
                  <MenuItem key={index} value={icon}>
                    {BREAD_IMAGES_LABEL[index]}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
          <FormHelperText error={true}>{imageError}</FormHelperText>
        </Box>
        <Box sx={{ width: '100%' }}>
          <FormControl fullWidth>
            <Typography sx={{ fontWeight: 'bold' }}>
              Kies dag van de week
            </Typography>
            <Select
              fullWidth
              value={dayOfWeek}
              onChange={(e) => handleChangeDayOfWeek(e.target.value)}
              error={dayOfWeekError}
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
          <FormHelperText error={true}>{dayOfWeekError}</FormHelperText>
        </Box>
      </Box>
      <Box sx={{ justifyContent: 'flex-end', gap: 2, display: 'flex' }}>
        {!isCreate && (
          <Button
            variant="contained"
            onClick={onDelete}
            sx={{
              backgroundColor: '#FA0547',
              minWidth: '120px',
              color: '#fff',
              fontWeight: 'bold',
              textTransform: 'none',
            }}
          >
            Delete
          </Button>
        )}
        <Button
          variant="contained"
          color="secondary"
          onClick={handleChange}
          sx={{
            fontWeight: 'bold',
            minWidth: '120px',
            textTransform: 'none',
          }}
        >
          {isCreate ? 'Create' : 'Edit'}
        </Button>
      </Box>
    </FormContainer>
  );
};

export default ChangeProductForm;
