import React from 'react';
import { Box, CircularProgress, Modal, Typography } from '@mui/material';

export const PaymentSucceededModal = ({ showSuccess, error, loading }) => {
  return (
    <Modal open={showSuccess}>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 300,
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          textAlign: 'center',
        }}
      >
        {!error ? (
          <>
            {loading ? (
              <>
                <CircularProgress size="40px" color="secondary" />
                <Typography variant="body1" sx={{ mt: 2, fontSize: '1.5rem' }}>
                  Bezig met opslaan...
                </Typography>
              </>
            ) : (
              <Typography variant="h4">Betaling geslaagd</Typography>
            )}
          </>
        ) : (
          <Typography
            variant="body1"
            color="error"
            sx={{ mt: 2, fontSize: '1.5rem' }}
          >
            Er ging iets mis, probeer het later nog eens.
          </Typography>
        )}
      </Box>
    </Modal>
  );
};
