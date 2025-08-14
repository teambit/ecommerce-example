import React from 'react';
import { SearchIcon } from './search-icon.js';

export const BasicSearchIcon = () => {
  return <SearchIcon />;
};

export const ColoredSearchIcon = () => {
  return <SearchIcon color="#007bff" />;
};

export const LargeSearchIcon = () => {
  return <SearchIcon size={36} />;
};

export const InteractiveSearchIcon = () => {
  const handleClick = () => {
    alert('Search icon clicked!');
  };

  return <SearchIcon onClick={handleClick} className="clickable-icon" />;
};