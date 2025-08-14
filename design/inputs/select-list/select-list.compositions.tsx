import React from 'react';
import { SelectList } from './select-list.js';

const fruitOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Orange' },
  { value: 'grape', label: 'Grape' },
  { value: 'strawberry', label: 'Strawberry' }
];

const sizeOptions = [
  { value: 'xs', label: 'Extra Small' },
  { value: 'sm', label: 'Small' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large' },
  { value: 'xl', label: 'Extra Large' },
  { value: 'xxl', label: 'Double Extra Large', disabled: true }
];

const colorOptions = [
  { value: 'red', label: 'Red' },
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'purple', label: 'Purple' },
  { value: 'black', label: 'Black' }
];

export const BasicSelectList = () => {
  return <SelectList options={fruitOptions} placeholder="Select a fruit" />;
};

export const WithSelectedValue = () => {
  return <SelectList options={fruitOptions} value="banana" placeholder="Select a fruit" />;
};

export const WithLabel = () => {
  return (
    <SelectList 
      options={sizeOptions} 
      label="Select size" 
      placeholder="Choose a size" 
      required={true}
    />
  );
};

export const WithError = () => {
  return (
    <SelectList 
      options={colorOptions} 
      label="Product color" 
      placeholder="Choose a color" 
      error="Please select a color"
    />
  );
};

export const DisabledSelectList = () => {
  return (
    <SelectList 
      options={fruitOptions} 
      label="Favorite fruit" 
      placeholder="Select a fruit" 
      disabled={true}
    />
  );
};