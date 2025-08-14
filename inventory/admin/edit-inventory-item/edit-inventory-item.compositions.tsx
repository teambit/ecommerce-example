import React from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { MockProvider } from '@shop-online/sports-shoes-platform.testing.mock-provider';
import { InventoryItem } from '@shop-online/inventory.entities.inventory-item';
import { User } from '@shop-online/sports-shoes-platform.entities.user';
import { EditInventoryItem } from './edit-inventory-item.js';

// Mock data
const mockUser = new User(
  'user123',
  'admin@example.com',
  'admin',
  'Admin User',
  'https://randomuser.me/api/portraits/men/1.jpg',
  ['admin'],
  '2023-01-01T00:00:00Z'
);

const mockNonAdminUser = new User(
  'user456',
  'user@example.com',
  'regularuser',
  'Regular User',
  'https://randomuser.me/api/portraits/women/1.jpg',
  ['user'],
  '2023-01-01T00:00:00Z'
);

const mockInventoryItem = new InventoryItem(
  'inv123',
  'prod456',
  'Nike Air Max 270',
  'Popular running shoes with air cushioning',
  129.99,
  45,
  'Warehouse A, Section 3, Shelf 2',
  10,
  'sup789'
);

// Mocks for the hooks
const mocks = [
  {
    request: { query: /GetInventoryItem/, variables: { id: 'inv123' } },
    result: {
      data: {
        inventoryItem: mockInventoryItem.toObject()
      }
    }
  },
  {
    request: { query: /GetProduct/, variables: { id: 'prod456' } },
    result: {
      data: {
        product: {
          id: 'prod456',
          name: 'Nike Air Max 270',
          description: 'Popular running shoes with air cushioning',
          price: 129.99,
          imageUrl: 'https://example.com/nike-air-max-270.jpg',
          categoryId: 'cat123'
        }
      }
    }
  },
  {
    request: { query: /UpdateInventoryItem/, variables: { id: 'inv123' } },
    result: {
      data: {
        updateInventoryItem: mockInventoryItem.toObject()
      }
    }
  }
];

export const BasicEditInventoryItem = () => {
  return (
    <MockProvider mocks={mocks} initialRoute="/inventory/inv123/edit">
      <Routes>
        <Route path="/inventory/:id/edit" element={<EditInventoryItem />} />
      </Routes>
    </MockProvider>
  );
};

export const WithAdminUser = () => {
  // Creating a mock with an admin user to show authorized view
  const mocksWithAuth = [
    ...mocks,
    {
      request: { query: /GetCurrentUser/ },
      result: {
        data: {
          me: mockUser.toObject()
        }
      }
    }
  ];

  return (
    <MockProvider mocks={mocksWithAuth} initialRoute="/inventory/inv123/edit">
      <Routes>
        <Route path="/inventory/:id/edit" element={<EditInventoryItem />} />
      </Routes>
    </MockProvider>
  );
};

export const WithoutAdminAccess = () => {
  // Creating a mock with a non-admin user to show unauthorized view
  const mocksWithNonAdmin = [
    ...mocks,
    {
      request: { query: /GetCurrentUser/ },
      result: {
        data: {
          me: mockNonAdminUser.toObject()
        }
      }
    }
  ];

  return (
    <MockProvider mocks={mocksWithNonAdmin} initialRoute="/inventory/inv123/edit">
      <Routes>
        <Route path="/inventory/:id/edit" element={<EditInventoryItem />} />
      </Routes>
    </MockProvider>
  );
};