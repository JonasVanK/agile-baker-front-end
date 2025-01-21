import React from 'react';
import { IconButton } from '@mui/material';
import { styled } from '@mui/system';
import PropTypes from 'prop-types';

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  position: 'fixed',
  top: theme.spacing(14),
  left: theme.spacing(5),
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.primary.main,
  '&:hover': {
    backgroundColor: theme.palette.secondaryHover.main,
    color: theme.palette.black,
  },
}));

const FixedIconButton = ({ onClick, children }) => {
  return <StyledIconButton onClick={onClick}>{children}</StyledIconButton>;
};

FixedIconButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default FixedIconButton;
