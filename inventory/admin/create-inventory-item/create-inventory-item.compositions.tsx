import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { User, mockUser } from '@shop-online/sports-shoes-platform.entities.user';
import { Product, mockProduct } from '@shop-online/products.entities.product';
import { CreateInventoryItem } from './create-inventory-item.js';

// Mock data
const adminUser = mockUser({
  id: 'admin1',
  username: 'admin',
  email: 'admin@sportsshoes.com',
  roles: ['admin']
});

const mockSneaker = mockProduct({
  id: 'prod-1',
  name: 'Air Max 90',
  description: 'Classic running shoe with visible air cushioning',
  price: 129.99,
  imageUrl: 'https://example.com/airmax90.jpg',
  categoryId: 'running-shoes'
});

export const BasicCreateInventoryItemForm = () => {
  return (
    <MockProvider mocks={[]} initialRoute="/inventory/create">
      <CreateInventoryItem />
    </MockProvider>
  );
};

export const PrefilledCreateInventoryItemForm = () => {
  const handleSuccess = (item) => {
    console.log('Item created:', item);
  };

  return (
    <MockProvider mocks={[]} initialRoute="/inventory/create">
      <CreateInventoryItem 
        productId="prod-1"
        onSuccess={handleSuccess}
      />
    </MockProvider>
  );
};

export const CreateInventoryItemFormWithError = () => {
  // This simulates a state where there was an error
  // We're using the real component and letting it show errors through its internal state
  return (
    <MemoryRouter initialEntries={['/inventory/create']}>
      <div style={{ backgroundColor: '#f8f9fa', padding: '2rem' }}>
        <CreateInventoryItem />
      </div>
    </MemoryRouter>
  );
};

export const CreateInventoryItemResponsive = () => {
  return (
    <MockProvider mocks={[]} initialRoute="/inventory/create" style={{ maxWidth: '480px', margin: '0 auto' }}>
      <CreateInventoryItem />
    </MockProvider>
  );
};