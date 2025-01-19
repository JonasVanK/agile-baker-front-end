import React, { useEffect, useState } from 'react';
import { Button, List, Typography } from '@mui/material';
import { Box, fontWeight, styled } from '@mui/system';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

const FormContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  maxWidth: '400px',
  padding: '20px',
});

const ChangeSiteForm = ({ Site, isCreateValue, onCreate, onDelete }) => {
  const [site, setSite] = useState();
  useEffect(() => {
    setSite(Site);
    console.log(Site);
  }, [Site]);

  const handleClick = (defaultorder) => {
    console.log(defaultorder);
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
            maxWidth: 950,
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
            onClick={() => handleClick('test')}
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
                    {defaultorder.day_of_week}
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
                        <Box
                          key={defaultorderProduct.id}
                          sx={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            paddingRight: 2,
                            paddingLeft: 2,
                          }}
                        >
                          <Typography sx={{ width: '20%' }}>
                            {defaultorderProduct.product_name}
                          </Typography>
                          <Typography sx={{ width: '20%' }}>
                            Aantal: {defaultorderProduct.amount}
                          </Typography>
                          <Typography sx={{ width: '20%' }}>
                            Prijs: {defaultorderProduct.price} Euro
                          </Typography>
                          <Button
                            onClick={() => handleClick(defaultorder)}
                            sx={{
                              backgroundColor: '#FAFAFA',
                              color: '#000',
                              boxShadow: 4,
                              justifyContent: 'center',
                              gap: 1,
                              width: '20%',
                            }}
                          >
                            Edit
                          </Button>
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>
              ))}
            </>
          )}
        </List>
      </Box>
      <Box sx={{ justifyContent: 'flex-end', gap: 2, display: 'flex' }}>
        {!isCreateValue && (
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
          onClick={console.log('test')}
          sx={{
            fontWeight: 'bold',
            minWidth: '120px',
            textTransform: 'none',
          }}
        >
          {isCreateValue ? 'Create' : 'Edit'}
        </Button>
      </Box>
    </FormContainer>
  );
};

export default ChangeSiteForm;
