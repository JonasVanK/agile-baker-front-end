import React, { useEffect, useState } from 'react';
import {
  Button,
  FormControl,
  FormHelperText,
  List,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { Box, styled } from '@mui/system';
import useFetchAllProducts from '../hooks/useFetchAllProducts';
import { numberToDayOfWeek, numberToDutchDayOfWeek } from '../utils/DayOfWeek';
import { validateDayOfWeek } from '../utils/ValidateProduct';

const FormContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  maxWidth: '400px',
  padding: '20px',
});

const ChangeSiteForm = ({
  Site,
  isCreateValue,
  onUpdateDefaultOrder,
  onCreate,
}) => {
  const [isCreateOrder, setIsCreateOrder] = useState(true);
  const { products } = useFetchAllProducts();
  const [site, setSite] = useState();
  const [aantal, setAantal] = useState(0);
  const [aantalError, setAantalError] = useState('');
  const [product, setProduct] = useState('');
  const [productError, setProductError] = useState('');
  const [dayOfWeek, setDayOfWeek] = useState('1');
  const [dayOfWeekError, setDayOfWeekError] = useState('');
  const [currentDay, setCurrentDay] = useState('');
  const [currentProduct, setCurrentProduct] = useState('');
  const [currentDefaultOrder, setCurrentDefaultOrder] = useState(null);
  useEffect(() => {
    if (products.length > 0) {
      setProduct(products[0].id);
    }
    if (currentDefaultOrder) {
      setCurrentDefaultOrder(currentDefaultOrder);
    } else {
      setProduct('');
      setCurrentDay(1);
      setCurrentProduct('');
      setDayOfWeek(1);
      setAantal(0);
      setIsCreateOrder(true);
    }
    if (Site) {
      setSite(Site);
    }
  }, [Site, currentDefaultOrder, products]);
  useEffect(() => {
    if (Site) {
      setSite(Site);
    }
    setCurrentDefaultOrder(null);
    setProduct('');
    setCurrentDay(1);
    setCurrentProduct('');
    setDayOfWeek(1);
    setAantal(0);
    setIsCreateOrder(true);
    setAantalError('');
    setDayOfWeekError('');
    setProductError('');
  }, [Site]);

  useEffect(() => {
    setIsCreateOrder(isCreateValue);
  }, [isCreateValue]);
  const handleClick = (defaultorder, day_of_week, defaultorderValue) => {
    setProduct(defaultorder.id);
    setCurrentProduct(defaultorder.id);
    setDayOfWeek(day_of_week);
    setCurrentDay(day_of_week);
    setAantal(defaultorder.amount);
    setIsCreateOrder(false);
    setCurrentDefaultOrder(defaultorderValue);
  };
  const handleNewOrder = () => {
    setProduct(products[0].id);
    setCurrentDay(1);
    setCurrentProduct('');
    setDayOfWeek(1);
    setAantal(0);
    setIsCreateOrder(true);
    setCurrentDefaultOrder(null);
  };
  const handleChangeAantal = (aantalValue) => {
    if (aantalValue === '' || isNaN(aantalValue)) {
      setAantalError('Geef een geldig aantal in');
    } else if (aantalValue < 1) {
      setAantalError('Je moet minstens 1 aanduiden');
    } else {
      setAantalError('');
    }

    setAantal(aantalValue);
  };
  const handleChangeProduct = (product) => {
    if (products.filter((e) => e.id === product).length === 0) {
      setProductError('geef een geldig product in');
    } else {
      setProductError('');
    }
    setProduct(product);
  };
  const handleChangeDayOfWeek = (dayOfWeek) => {
    const error = validateDayOfWeek(dayOfWeek);
    if (error) {
      setDayOfWeekError(error);
    } else {
      setDayOfWeekError('');
    }
    setDayOfWeek(dayOfWeek);
  };
  const handleEdit = () => {
    handleChangeAantal(aantal);
    handleChangeDayOfWeek(dayOfWeek);
    handleChangeProduct(product);
    if (
      aantalError ||
      dayOfWeekError ||
      productError ||
      !product ||
      !dayOfWeek ||
      !aantal
    ) {
      return;
    }
    if (isCreateOrder) {
      const defaultorderExists = site.orderList.filter(
        (e) => e.day_of_week === dayOfWeek
      );

      if (defaultorderExists) {
        if (defaultorderExists[0].products.length === 0) {
          const updatedDefaultOrder = {
            ...defaultorderExists[0],
            products: [{ amount: aantal, id: product }],
          };
          handleUpdate(updatedDefaultOrder);
        } else {
          const productAlreadyExists = defaultorderExists[0].products.filter(
            (e) => e.id === product
          );
          if (productAlreadyExists && productAlreadyExists[0]) {
            setProductError(
              'Er is al een standaard order voor dit item op deze dag'
            );
            return;
          }
          defaultorderExists[0].products.push({ amount: aantal, id: product });
          const updatedDefaultOrder = {
            ...defaultorderExists[0],
            products: defaultorderExists[0].products.map((singleProduct) => {
              return singleProduct;
            }),
          };
          handleUpdate(updatedDefaultOrder);
        }
      } else {
        const query = `mutation { createDefaultOrder(defaultOrder: {site_id:  ${site.site_id}, day_of_week: "${numberToDayOfWeek(dayOfWeek)}", products: [{id: ${product}, amount: ${aantal}}]}) { id } }`;
        onCreate(query);
      }
    } else {
      if (!currentDefaultOrder) {
        return;
      }
      const updatedDefaultOrder = {
        ...currentDefaultOrder,
        products: currentDefaultOrder.products.map((singleProduct) => {
          if (singleProduct.id === currentProduct) {
            return { ...singleProduct, amount: aantal, id: product };
          }
          return singleProduct;
        }),
      };
      handleUpdate(updatedDefaultOrder);
    }
  };
  const handleDelete = () => {
    const updatedDefaultOrder = {
      ...currentDefaultOrder,
      products: currentDefaultOrder.products.filter(
        (product) => product.id !== currentProduct
      ),
    };
    handleUpdate(updatedDefaultOrder);
  };
  const handleUpdate = async (updatedDefaultOrder) => {
    let query = '';
    query = `mutation { updateDefaultOrder(defaultOrder: {id:  ${updatedDefaultOrder.id}, products: [${updatedDefaultOrder.products
      .map((product) => `{id: ${product.id}, amount: ${product.amount}}`)
      .join(', ')}]}) { id } }`;

    onUpdateDefaultOrder(query);
    setProduct('');
    setCurrentDay(1);
    setCurrentProduct('');
    setDayOfWeek(1);
    setAantal(0);
    setIsCreateOrder(true);
    setCurrentDefaultOrder(null);
  };
  return (
    <FormContainer
      sx={{
        width: '100%',
        maxWidth: 950,
        gap: 5,
        backgroundColor: '#F4F4F4',
        boxShadow: 'inset 0 0 3px rgba(0, 0, 0, 0.5)',
        borderRadius: 5,
        padding: 1,
        paddingBottom: 5,
      }}
    >
      <Box
        sx={{
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box
          sx={{
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
            display: 'flex',
            padding: 1.5,
            alignContent: 'center',
            justifyContent: 'flex-end',
            width: '100%',
          }}
        >
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            onClick={() => handleNewOrder()}
            sx={{
              marginTop: 0,
              paddingTop: 1,
              paddingBottom: 1,
              maxWidth: 250,
            }}
            fullWidth
          >
            Nieuwe bestelling
          </Button>
        </Box>
        <List
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          {site && site.orderList && site.orderList.length > 0 && (
            <>
              {site.orderList.map((defaultorder) => (
                <Box
                  key={defaultorder.id}
                  sx={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    paddingRight: 2,
                    paddingLeft: 2,
                  }}
                >
                  <Typography sx={{ fontWeight: 'bold', marginBottom: 3 }}>
                    {numberToDutchDayOfWeek(defaultorder.day_of_week)}
                  </Typography>
                  {defaultorder.products && (
                    <Box
                      sx={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                      }}
                    >
                      {defaultorder.products.map((defaultorderProduct) => (
                        <>
                          <Box
                            key={defaultorder.id + ' ' + defaultorderProduct.id}
                            sx={{
                              width: '100%',
                              display: 'flex',
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              paddingRight: 2,
                              paddingLeft: 2,
                              paddingBottom: 1,
                              paddingTop: 1,
                            }}
                          >
                            <Typography
                              sx={{
                                width: '20%',
                                alignItems: 'center',
                                display: 'flex',
                              }}
                            >
                              {defaultorderProduct.product_name}
                            </Typography>
                            <Typography
                              sx={{
                                width: '20%',
                                alignItems: 'center',
                                display: 'flex',
                              }}
                            >
                              Aantal: {defaultorderProduct.amount}
                            </Typography>
                            <Typography
                              sx={{
                                width: '20%',
                                alignItems: 'center',
                                display: 'flex',
                              }}
                            >
                              Prijs: {defaultorderProduct.price} Euro
                            </Typography>
                            <Button
                              onClick={() =>
                                handleClick(
                                  defaultorderProduct,
                                  defaultorder.day_of_week,
                                  defaultorder
                                )
                              }
                              sx={{
                                backgroundColor:
                                  defaultorder.day_of_week === currentDay &&
                                  defaultorderProduct.id === currentProduct &&
                                  defaultorder.id === currentDefaultOrder.id
                                    ? '#6200EE'
                                    : '#FAFAFA',
                                color:
                                  defaultorder.day_of_week === currentDay &&
                                  defaultorderProduct.id === currentProduct &&
                                  defaultorder.id === currentDefaultOrder.id
                                    ? '#fff'
                                    : '#000',
                                boxShadow: 4,
                                justifyContent: 'center',
                                gap: 1,
                                width: '20%',
                              }}
                            >
                              Edit
                            </Button>
                          </Box>
                          <Box
                            sx={{
                              width: '50%',
                              borderTop: 1,
                              borderColor: '#21212151',
                            }}
                          />
                        </>
                      ))}
                    </Box>
                  )}
                </Box>
              ))}
            </>
          )}
        </List>
      </Box>
      <Box
        sx={{
          justifyContent: 'space-between',
          gap: 2,
          display: 'flex',
          flexDirection: 'column',
          width: '80%',
        }}
      >
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ width: '45%' }}>
            <FormControl fullWidth>
              <Typography sx={{ fontWeight: 'bold' }}>Product</Typography>
              <Select
                fullWidth
                value={product}
                onChange={(e) => handleChangeProduct(e.target.value)}
                error={productError.length > 0}
              >
                {products.map((product) => {
                  return (
                    <MenuItem key={product.id} value={product.id}>
                      {product.product_name}
                    </MenuItem>
                  );
                })}
              </Select>
            </FormControl>
            <FormHelperText error={true}>{productError}</FormHelperText>
          </Box>
          <Box sx={{ width: '45%' }}>
            <Typography sx={{ fontWeight: 'bold' }}>Aantal</Typography>
            <TextField
              variant="outlined"
              fullWidth
              margin="normal"
              value={aantal}
              onChange={(e) => handleChangeAantal(e.target.value)}
              color="secondary"
              error={aantalError.length > 0}
              sx={{ marginTop: 0, marginBottom: 0 }}
            />
            <FormHelperText error={true}>{aantalError}</FormHelperText>
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            gap: 5,
            width: '100%',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ width: '45%' }}>
            <FormControl fullWidth>
              <Typography sx={{ fontWeight: 'bold' }}>
                Kies dag van de week
              </Typography>
              <Select
                disabled={!isCreateOrder}
                fullWidth
                value={dayOfWeek}
                onChange={(e) => handleChangeDayOfWeek(e.target.value)}
                error={dayOfWeekError.length > 0}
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
          <Box
            sx={{
              width: '45%',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 2,
              flexWrap: 'wrap',
            }}
          >
            {!isCreateOrder && (
              <Button
                variant="contained"
                onClick={handleDelete}
                sx={{
                  backgroundColor: '#FA0547',
                  minWidth: '120px',
                  color: '#fff',
                  fontWeight: 'bold',
                  textTransform: 'none',
                  padding: 1,
                  width: '45%',
                }}
              >
                Delete
              </Button>
            )}
            <Button
              variant="contained"
              color="secondary"
              onClick={handleEdit}
              sx={{
                fontWeight: 'bold',
                minWidth: '120px',
                textTransform: 'none',
                padding: 1,
                width: '45%',
              }}
            >
              {isCreateOrder ? 'Create' : 'Edit'}
            </Button>
          </Box>
        </Box>
      </Box>
    </FormContainer>
  );
};

export default ChangeSiteForm;
