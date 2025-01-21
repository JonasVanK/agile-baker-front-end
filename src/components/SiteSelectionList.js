import React, { useEffect, useState } from 'react';
import { Button, Box, List, Typography } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

const SiteSelectionList = ({ Sites, onSelect, selectedSite }) => {
  const [selectedId, setSelectedId] = useState();
  const [sites, setSites] = useState();
  useEffect(() => {
    if (!selectedSite || selectedSite.site_id !== selectedId) {
      setSelectedId(null);
    }
    setSites(Sites);
  }, [selectedSite, selectedId, Sites]);

  const handleClick = (site) => {
    if (site) {
      setSelectedId(site.site_id);
    } else {
      setSelectedId(null);
    }
    onSelect(site);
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
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontWeight: 'bold',
            marginLeft: 2,
            alignItems: 'center',
            display: 'flex',
          }}
        >
          Alle sites
        </Typography>
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          onClick={() => handleClick()}
          sx={{ marginTop: 0, paddingTop: 1, paddingBottom: 1, maxWidth: 250 }}
          fullWidth
        >
          Site toevoegen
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
          {sites && (
            <>
              {sites.map((site) => (
                <Button
                  key={site.site_id}
                  onClick={() => handleClick(site)}
                  sx={{
                    backgroundColor:
                      selectedId === site.site_id ? '#6200EE' : '#FAFAFA',
                    color: selectedId === site.site_id ? '#fff' : '#000',
                    width: 290,
                    boxShadow: 4,
                    justifyContent: 'center',
                    gap: 1,
                  }}
                >
                  {site.site_name}
                  <EditOutlinedIcon
                    sx={{
                      color: selectedId === site.site_id ? '#fff' : '#000',
                    }}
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

export default SiteSelectionList;
