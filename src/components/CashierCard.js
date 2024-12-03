// src/components/CashierCard.js
import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardMedia, CardContent, Typography } from '@mui/material';

const CashierCard = ({ cashier, isSelected, onSelect }) => {
  return (
    <Card
      sx={{
        width: 200,
        cursor: 'pointer',
        border: isSelected ? '3px solid #4caf50' : '1px solid #ddd',
        boxShadow: isSelected ? 6 : 2,
        backgroundColor: isSelected ? 'rgba(76, 175, 80, 0.1)' : 'white',
        transition: 'all 0.3s ease-in-out',
      }}
      onClick={() => onSelect(cashier)}
      role="button"
      aria-label={`Selecteer ${cashier.first_name} ${cashier.last_name}`}
    >
      <CardMedia
        component="img"
        height="140"
        image={cashier.image}
        alt={`Afbeelding van ${cashier.first_name} ${cashier.last_name}`}
      />
      <CardContent>
        <Typography align="center" variant="h6" sx={{ fontWeight: 'bold' }}>
          {cashier.first_name} {cashier.last_name}
        </Typography>
      </CardContent>
    </Card>
  );
};

// Added PropTypes for type checking
CashierCard.propTypes = {
  cashier: PropTypes.shape({
    first_name: PropTypes.string.isRequired,
    last_name: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  isSelected: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default CashierCard;
