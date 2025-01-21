import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  FormHelperText,
  TextField,
  Typography,
} from '@mui/material';
import useFetchAllSites from '../hooks/useFetchAllSites';
import SiteSelectionList from '../components/SiteSelectionList';
import ChangeSiteForm from '../components/ChangeSiteForm';
import { FetchWithToken } from '../services/DataBaseConnection';
import { styled } from '@mui/system';
import { validateProductName } from '../utils/ValidateProduct';
import { Helmet } from 'react-helmet';
import { Menu as MenuIcon } from '@mui/icons-material';
import BurgerMenu from '../components/BurgerMenu';
import FixedIconButton from '../components/FixedIconButton';

const FormContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  maxWidth: '400px',
  padding: '20px',
});

const DashboardProductPage = () => {
  const { loading, error, sites, fetchSites } = useFetchAllSites();
  const [selected, setSelected] = useState();
  const [isCreate, setIsCreate] = useState(false);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => {
    const siteReplace = {
      site_id: null,
      site_name: '',
      orderList: [],
    };
    setIsCreate(true);
    setSelected(siteReplace);
  }, []);
  useEffect(() => {
    if (!sites || !selected) {
      return;
    }
    const currentsite = sites.filter((e) => {
      return e.site_id === selected.site_id;
    });

    setSelected(currentsite[0]);
  }, [selected, sites]);
  const handleSelectSite = (site) => {
    if (site) {
      setSelected(site);
      setIsCreate(false);
    } else {
      const siteReplace = {
        site_id: null,
        site_name: '',
        orderList: [],
      };
      setIsCreate(true);
      setSelected(siteReplace);
    }
  };
  const handleUpdateDefaultOrder = async (query) => {
    await FetchWithToken(query);
    await fetchSites();
  };
  const handleCreateOrder = async (query) => {
    await FetchWithToken(query);
    await fetchSites();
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

  const handleCreate = async () => {
    handleChangeName(name);
    if (validateProductName(name)) {
      return;
    }
    const query = `mutation { createSite(site: {name: "${name}"}) { id name } }`;
    await FetchWithToken(query);
    setName('');
    await fetchSites();
  };
  const handleChangeName = (e) => {
    const error = validateProductName(e);
    if (error) {
      setNameError('Geef een geldige site naam in');
    } else {
      setNameError('');
    }

    setName(e);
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
            <title>Dashboard Product Page</title>
          </Helmet>

          <FixedIconButton onClick={toggleDrawer(true)}>
            <MenuIcon />
          </FixedIconButton>

          <BurgerMenu drawerOpen={drawerOpen} toggleDrawer={toggleDrawer} />

          <SiteSelectionList
            Sites={sites}
            selectedSite={selected}
            onSelect={(e) => handleSelectSite(e)}
          />
          {selected ? (
            <ChangeSiteForm
              Site={selected}
              isCreateValue={isCreate}
              onCreate={handleCreateOrder}
              onUpdateDefaultOrder={handleUpdateDefaultOrder}
            />
          ) : (
            <FormContainer
              sx={{
                width: '100%',
                maxWidth: 950,
                height: '30vh',
                gap: 5,
                backgroundColor: '#F4F4F4',
                boxShadow: 'inset 0 0 3px rgba(0, 0, 0, 0.5)',
                borderRadius: 5,
                padding: 1,
              }}
            >
              <Box sx={{ width: '45%' }}>
                <Typography sx={{ fontWeight: 'bold' }}>Naam</Typography>
                <TextField
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  value={name}
                  onChange={(e) => handleChangeName(e.target.value)}
                  color="secondary"
                  error={nameError.length > 0}
                  sx={{ marginTop: 0, marginBottom: 0 }}
                />
                <FormHelperText error={true}>{nameError}</FormHelperText>
              </Box>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleCreate}
                sx={{
                  fontWeight: 'bold',
                  minWidth: '120px',
                  textTransform: 'none',
                  padding: 1,
                  width: '45%',
                }}
              >
                Create
              </Button>
            </FormContainer>
          )}
        </>
      ) : (
        <Typography variant="body1" color="error">
          Er is een probleem met het laden van de sites. Probeer het later nog
          eens.
        </Typography>
      )}
    </Box>
  );
};

export default DashboardProductPage;
