import React from 'react';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { InventoryIcon } from './inventory-icon.js';

export const BasicInventoryIcon = () => {
  return (
    <MockProvider>
      <InventoryIcon />
    </MockProvider>
  );
};

export const CustomSizeInventoryIcon = () => {
  return (
    <MockProvider>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <InventoryIcon size={16} />
        <InventoryIcon size={24} />
        <InventoryIcon size={32} />
        <InventoryIcon size={48} />
      </div>
    </MockProvider>
  );
};

export const CustomColorInventoryIcon = () => {
  return (
    <MockProvider>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <InventoryIcon style={{ color: '#3498db' }} />
        <InventoryIcon style={{ color: '#e74c3c' }} />
        <InventoryIcon style={{ color: '#2ecc71' }} />
        <InventoryIcon style={{ color: '#f39c12' }} />
      </div>
    </MockProvider>
  );
};

export const CustomTitleInventoryIcon = () => {
  return (
    <MockProvider>
      <InventoryIcon title="Product Inventory" size={32} />
    </MockProvider>
  );
};