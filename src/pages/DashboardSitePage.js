import React, { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import useFetchAllSites from '../hooks/useFetchAllSites';
import SiteSelectionList from '../components/SiteSelectionList';
import ChangeSiteForm from '../components/ChangeSiteForm';

const DashboardProductPage = () => {
  const { loading, error, sites, fetchSites } = useFetchAllSites();
  const [selected, setSelected] = useState();
  const [isCreate, setIsCreate] = useState(false);
  useEffect(() => {
    const siteReplace = {
      site_id: null,
      site_name: '',
      orderList: [],
    };
    setIsCreate(true);
    setSelected(siteReplace);
  }, []);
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
  useEffect(() => {
    console.log(sites);
  }, [sites]);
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
          <Typography>hello</Typography>
          <SiteSelectionList
            Sites={sites}
            selectedSite={selected}
            onSelect={(e) => handleSelectSite(e)}
          />
          <ChangeSiteForm
            Site={selected}
            isCreateValue={isCreate}
            onCreate={console.log('test')}
            onDelete={console.log('delete')}
          />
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
